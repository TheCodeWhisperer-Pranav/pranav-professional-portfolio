import { useCallback, useEffect, useId, useRef, useState } from 'react'

const PIVOT = { x: 68, y: 75 }
const CABLE_ATTACHMENT = { x: 100, y: 94 }
const CABLE_ANCHOR = { x: 105, y: 222 }
const MAX_ANGLE = 64
const ACTIVATION_ANGLE = 34
const SPRING_STIFFNESS = 250
const SPRING_DAMPING = 28
const CABLE_STIFFNESS = 48
const CABLE_DAMPING = 12

function clamp(value, min, max) {
  return Math.min(Math.max(value, min), max)
}

function toRadians(degrees) {
  return (degrees * Math.PI) / 180
}

function normalizeDegrees(degrees) {
  let normalized = degrees
  while (normalized > 180) normalized -= 360
  while (normalized < -180) normalized += 360
  return normalized
}

function rotatePoint(point, angle) {
  const radians = toRadians(angle)
  const x = point.x - PIVOT.x
  const y = point.y - PIVOT.y

  return {
    x: PIVOT.x + x * Math.cos(radians) - y * Math.sin(radians),
    y: PIVOT.y + x * Math.sin(radians) + y * Math.cos(radians),
  }
}

function cablePath(angle, cableAngle, cableVelocity) {
  const start = rotatePoint(CABLE_ATTACHMENT, angle)
  const dx = CABLE_ANCHOR.x - start.x
  const dy = CABLE_ANCHOR.y - start.y
  const length = Math.max(Math.hypot(dx, dy), 1)
  const normal = { x: -dy / length, y: dx / length }
  const lag = cableAngle - angle
  const slack = Math.max(3, 17 - angle * 0.19)
  const flex = clamp(lag * 0.22 + cableVelocity * 0.045, -14, 14)
  const bend = slack + flex
  const firstControl = {
    x: start.x + dx * 0.28 + normal.x * bend,
    y: start.y + dy * 0.28 + normal.y * bend,
  }
  const secondControl = {
    x: start.x + dx * 0.76 + normal.x * (bend - flex * 0.48),
    y: start.y + dy * 0.76 + normal.y * (bend - flex * 0.48),
  }

  return `M ${start.x.toFixed(2)} ${start.y.toFixed(2)} C ${firstControl.x.toFixed(2)} ${firstControl.y.toFixed(2)}, ${secondControl.x.toFixed(2)} ${secondControl.y.toFixed(2)}, ${CABLE_ANCHOR.x} ${CABLE_ANCHOR.y}`
}

function getPointerAngle(event, svg) {
  const matrix = svg?.getScreenCTM()
  if (!matrix) return null

  const point = svg.createSVGPoint()
  point.x = event.clientX
  point.y = event.clientY
  const localPoint = point.matrixTransform(matrix.inverse())

  return Math.atan2(localPoint.y - PIVOT.y, localPoint.x - PIVOT.x) * (180 / Math.PI)
}

function createPhysicsState() {
  return {
    angle: 0,
    velocity: 0,
    cableAngle: 0,
    cableVelocity: 0,
    lastFrame: 0,
    phase: 'idle',
    pullStartedAt: 0,
    activationTriggered: false,
  }
}

export default function FlushLeverThemeControl({ isDark, onThemeToggle }) {
  const rawId = useId()
  const idPrefix = rawId.replace(/[^a-zA-Z0-9_-]/g, '')
  const [isDragging, setIsDragging] = useState(false)
  const [hintVisible, setHintVisible] = useState(true)
  const buttonRef = useRef(null)
  const svgRef = useRef(null)
  const leverRef = useRef(null)
  const cableShadowRef = useRef(null)
  const cableBaseRef = useRef(null)
  const cableBraidRef = useRef(null)
  const cableHighlightRef = useRef(null)
  const frameRef = useRef(0)
  const physicsRef = useRef(createPhysicsState())
  const pointerRef = useRef(null)
  const reducedMotionRef = useRef(false)

  const renderMechanism = useCallback(() => {
    const physics = physicsRef.current
    const transform = `rotate(${physics.angle.toFixed(2)} ${PIVOT.x} ${PIVOT.y})`
    const path = cablePath(physics.angle, physics.cableAngle, physics.cableVelocity)

    leverRef.current?.setAttribute('transform', transform)
    cableShadowRef.current?.setAttribute('d', path)
    cableBaseRef.current?.setAttribute('d', path)
    cableBraidRef.current?.setAttribute('d', path)
    cableHighlightRef.current?.setAttribute('d', path)
  }, [])

  const activateTheme = useCallback(() => {
    const physics = physicsRef.current
    if (physics.activationTriggered) return
    physics.activationTriggered = true

    const bounds = svgRef.current?.getBoundingClientRect()
    if (!bounds || !svgRef.current) {
      onThemeToggle({ x: window.innerWidth - 54, y: 112 })
      return
    }

    const matrix = svgRef.current.getScreenCTM()
    if (matrix) {
      const pivotPoint = svgRef.current.createSVGPoint()
      pivotPoint.x = PIVOT.x
      pivotPoint.y = PIVOT.y
      const viewportPivot = pivotPoint.matrixTransform(matrix)
      onThemeToggle({ x: viewportPivot.x, y: viewportPivot.y })
      return
    }

    onThemeToggle({
      x: bounds.left + (PIVOT.x / 190) * bounds.width,
      y: bounds.top + (PIVOT.y / 250) * bounds.height,
    })
  }, [onThemeToggle])

  const animate = useCallback(
    function animateFrame(now) {
      const physics = physicsRef.current
      const elapsed = physics.lastFrame ? (now - physics.lastFrame) / 1000 : 1 / 60
      const deltaTime = clamp(elapsed, 1 / 240, 0.032)
      physics.lastFrame = now

      if (physics.phase !== 'drag') {
        const isKeyboardPull = physics.phase === 'keyboard-pull'
        const targetAngle = isKeyboardPull ? MAX_ANGLE : 0
        const reduceMotion = reducedMotionRef.current
        const stiffness = reduceMotion ? SPRING_STIFFNESS * 1.8 : isKeyboardPull ? 380 : SPRING_STIFFNESS
        const damping = reduceMotion ? 42 : isKeyboardPull ? 34 : SPRING_DAMPING
        const acceleration = stiffness * (targetAngle - physics.angle) - damping * physics.velocity

        physics.velocity += acceleration * deltaTime
        physics.angle = clamp(physics.angle + physics.velocity * deltaTime, -5, MAX_ANGLE + 4)

        if (
          isKeyboardPull &&
          physics.angle >= ACTIVATION_ANGLE &&
          !physics.activationTriggered
        ) {
          activateTheme()
        }

        if (
          isKeyboardPull &&
          (now - physics.pullStartedAt >= 245 || physics.angle >= MAX_ANGLE - 1)
        ) {
          physics.phase = 'spring-return'
        }
      }

      const cableAcceleration =
        CABLE_STIFFNESS * (physics.angle - physics.cableAngle) - CABLE_DAMPING * physics.cableVelocity
      physics.cableVelocity += cableAcceleration * deltaTime
      physics.cableAngle += physics.cableVelocity * deltaTime
      renderMechanism()

      const isSettled =
        physics.phase === 'spring-return' &&
        Math.abs(physics.angle) < 0.12 &&
        Math.abs(physics.velocity) < 1.5 &&
        Math.abs(physics.cableAngle) < 0.18 &&
        Math.abs(physics.cableVelocity) < 1.5

      if (isSettled) {
        physics.angle = 0
        physics.velocity = 0
        physics.cableAngle = 0
        physics.cableVelocity = 0
        physics.phase = 'idle'
        physics.lastFrame = 0
        renderMechanism()
        frameRef.current = 0
        setIsDragging(false)
        return
      }

      if (physics.phase === 'idle') {
        const cableSettled =
          Math.abs(physics.cableAngle) < 0.18 && Math.abs(physics.cableVelocity) < 1.5
        if (cableSettled) {
          physics.cableAngle = 0
          physics.cableVelocity = 0
          physics.lastFrame = 0
          renderMechanism()
          frameRef.current = 0
          return
        }
      }

      frameRef.current = window.requestAnimationFrame(animateFrame)
    },
    [activateTheme, renderMechanism],
  )

  const ensureAnimation = useCallback(() => {
    if (frameRef.current) return
    physicsRef.current.lastFrame = 0
    frameRef.current = window.requestAnimationFrame(animate)
  }, [animate])

  const beginKeyboardPull = useCallback(() => {
    const physics = physicsRef.current
    if (physics.phase !== 'idle') return

    setHintVisible(false)
    physics.phase = 'keyboard-pull'
    physics.pullStartedAt = performance.now()
    physics.velocity = 0
    physics.activationTriggered = false
    ensureAnimation()
  }, [ensureAnimation])

  const handleKeyDown = useCallback(
    (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return
      event.preventDefault()
      if (event.repeat) return
      beginKeyboardPull()
    },
    [beginKeyboardPull],
  )

  const handlePointerDown = useCallback(
    (event) => {
      const grip = event.target instanceof Element ? event.target.closest('[data-lever-grip]') : null
      const physics = physicsRef.current
      if (!grip || physics.phase !== 'idle') return

      const pointerAngle = getPointerAngle(event, svgRef.current)
      if (pointerAngle === null) return

      event.preventDefault()
      setHintVisible(false)
      setIsDragging(true)
      pointerRef.current = {
        pointerId: event.pointerId,
        startPointerAngle: pointerAngle,
        startLeverAngle: physics.angle,
        lastAngle: physics.angle,
        lastMoveTime: event.timeStamp || performance.now(),
      }
      physics.phase = 'drag'
      physics.velocity = 0
      physics.activationTriggered = false

      try {
        buttonRef.current?.setPointerCapture(event.pointerId)
      } catch {
        // Pointer capture is optional on older browsers; dragging still works over the control.
      }

      ensureAnimation()
    },
    [ensureAnimation],
  )

  const handlePointerMove = useCallback((event) => {
    const physics = physicsRef.current
    const pointer = pointerRef.current
    if (physics.phase !== 'drag' || !pointer || pointer.pointerId !== event.pointerId) return

    const pointerAngle = getPointerAngle(event, svgRef.current)
    if (pointerAngle === null) return

    const difference = normalizeDegrees(pointerAngle - pointer.startPointerAngle)
    const nextAngle = clamp(pointer.startLeverAngle + difference, 0, MAX_ANGLE)
    const now = event.timeStamp || performance.now()
    const deltaTime = Math.max((now - pointer.lastMoveTime) / 1000, 1 / 240)
    physics.velocity = clamp((nextAngle - pointer.lastAngle) / deltaTime, -360, 520)
    physics.angle = nextAngle
    pointer.lastAngle = nextAngle
    pointer.lastMoveTime = now
  }, [])

  const finishPointerPull = useCallback(
    (completed) => {
      const physics = physicsRef.current
      if (physics.phase !== 'drag') return

      if (completed && physics.angle >= ACTIVATION_ANGLE) activateTheme()
      physics.phase = 'spring-return'
      pointerRef.current = null
      setIsDragging(false)
      ensureAnimation()
    },
    [activateTheme, ensureAnimation],
  )

  useEffect(() => {
    renderMechanism()

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    const updateMotionPreference = (event) => {
      reducedMotionRef.current = event.matches
    }
    reducedMotionRef.current = motionQuery.matches
    motionQuery.addEventListener('change', updateMotionPreference)

    const reduceMotion = reducedMotionRef.current
    if (!reduceMotion) {
      physicsRef.current.cableAngle = 5
      ensureAnimation()
    }

    const hintTimer = window.setTimeout(() => setHintVisible(false), 6200)
    return () => {
      window.clearTimeout(hintTimer)
      motionQuery.removeEventListener('change', updateMotionPreference)
      if (frameRef.current) window.cancelAnimationFrame(frameRef.current)
      frameRef.current = 0
    }
  }, [ensureAnimation, renderMechanism])

  return (
    <div className={`flush-lever-control${isDragging ? ' is-dragging' : ''}`}>
      <button
        aria-label="Pull the flush lever to change the color theme"
        aria-pressed={isDark}
        className="flush-lever-control__button"
        onKeyDown={handleKeyDown}
        onLostPointerCapture={() => finishPointerPull(false)}
        onPointerCancel={() => finishPointerPull(false)}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={() => finishPointerPull(true)}
        ref={buttonRef}
        type="button"
      >
        <svg
          aria-hidden="true"
          className="flush-lever-control__svg"
          ref={svgRef}
          viewBox="0 0 190 250"
        >
          <defs>
            <linearGradient id={`${idPrefix}-plate`} x1="0" x2="1" y1="0" y2="1">
              <stop offset="0" stopColor="#f3f0eb" />
              <stop offset="0.26" stopColor="#aeb5b6" />
              <stop offset="0.55" stopColor="#e2e5e2" />
              <stop offset="0.78" stopColor="#7d898e" />
              <stop offset="1" stopColor="#cbd0cf" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-lever`} x1="0" x2="0.9" y1="0" y2="1">
              <stop offset="0" stopColor="#f6f4ef" />
              <stop offset="0.32" stopColor="#abb3b4" />
              <stop offset="0.58" stopColor="#f1f0eb" />
              <stop offset="0.82" stopColor="#758187" />
              <stop offset="1" stopColor="#d8dcda" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-grip`} x1="0" x2="0.8" y1="0" y2="1">
              <stop offset="0" stopColor="#f0eee8" />
              <stop offset="0.2" stopColor="#9ca5a7" />
              <stop offset="0.55" stopColor="#d8ddda" />
              <stop offset="0.82" stopColor="#707d83" />
              <stop offset="1" stopColor="#aeb6b6" />
            </linearGradient>
            <linearGradient id={`${idPrefix}-cable`} x1="0" x2="1" y1="0" y2="0">
              <stop offset="0" stopColor="#202b2f" />
              <stop offset="0.3" stopColor="#a6afb0" />
              <stop offset="0.5" stopColor="#59676d" />
              <stop offset="0.72" stopColor="#d5d9d5" />
              <stop offset="1" stopColor="#334147" />
            </linearGradient>
            <filter id={`${idPrefix}-shadow`} height="150%" width="150%" x="-25%" y="-20%">
              <feGaussianBlur in="SourceAlpha" stdDeviation="2.2" />
              <feOffset dy="3" />
              <feComponentTransfer>
                <feFuncA slope="0.32" type="linear" />
              </feComponentTransfer>
              <feMerge>
                <feMergeNode />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <path
            d="M 105 222 L 105 232"
            fill="none"
            stroke="#56646a"
            strokeLinecap="round"
            strokeWidth="8"
          />
          <rect
            fill={`url(#${idPrefix}-plate)`}
            filter={`url(#${idPrefix}-shadow)`}
            height="88"
            rx="13"
            stroke="#68777d"
            strokeWidth="1.7"
            width="86"
            x="27"
            y="32"
          />
          <rect
            fill="none"
            height="77"
            opacity="0.5"
            rx="9"
            stroke="#f6f5f0"
            strokeWidth="1"
            width="75"
            x="32.5"
            y="37.5"
          />
          <path d="M 38 44 H 96" opacity="0.48" stroke="#fff" strokeWidth="1.2" />

          <g aria-hidden="true">
            {[
              [39, 44],
              [101, 44],
              [39, 107],
              [101, 107],
            ].map(([x, y]) => (
              <g key={`${x}-${y}`}>
                <circle cx={x} cy={y} fill="#566269" r="4.2" />
                <circle cx={x - 0.6} cy={y - 0.7} fill="#d9ddda" r="2.8" />
                <path d={`M ${x - 1.5} ${y + 1.1} L ${x + 1.2} ${y - 1.4}`} stroke="#68747a" strokeWidth="0.8" />
              </g>
            ))}
          </g>

          <path
            d="M 98 222 C 95 218 95 214 100 210"
            fill="none"
            stroke="#35434a"
            strokeWidth="7"
          />
          <path
            d="M 98 222 C 96 218 97 214 100 211"
            fill="none"
            stroke="#d3d8d5"
            strokeLinecap="round"
            strokeWidth="1.2"
          />

          <path
            d={cablePath(0, 0, 0)}
            fill="none"
            opacity="0.58"
            ref={cableShadowRef}
            stroke="#000201"
            strokeLinecap="round"
            strokeWidth="6"
            transform="translate(1 1.5)"
          />
          <path
            d={cablePath(0, 0, 0)}
            fill="none"
            ref={cableBaseRef}
            stroke={`url(#${idPrefix}-cable)`}
            strokeLinecap="round"
            strokeWidth="4.2"
          />
          <path
            d={cablePath(0, 0, 0)}
            fill="none"
            opacity="0.8"
            ref={cableBraidRef}
            stroke="#d9dfdd"
            strokeDasharray="1.4 2.1"
            strokeLinecap="round"
            strokeWidth="1.2"
          />
          <path
            d={cablePath(0, 0, 0)}
            fill="none"
            opacity="0.55"
            ref={cableHighlightRef}
            stroke="#fff"
            strokeDasharray="7 18"
            strokeLinecap="round"
            strokeWidth="0.8"
          />

          <g ref={leverRef}>
            <path d="M 67 75 L 100 94" fill="none" stroke="#536168" strokeLinecap="round" strokeWidth="9" />
            <path d="M 67 75 L 100 94" fill="none" stroke={`url(#${idPrefix}-lever)`} strokeLinecap="round" strokeWidth="6.2" />
            <circle cx="100" cy="94" fill="#47565c" r="5.5" />
            <circle cx="100" cy="94" fill={`url(#${idPrefix}-plate)`} r="3.3" />

            <path
              d="M 68 74 C 82 66 103 53 127 51"
              fill="none"
              stroke="#57656b"
              strokeLinecap="round"
              strokeWidth="12"
            />
            <path
              d="M 68 73 C 84 65 105 54 127 51"
              fill="none"
              stroke={`url(#${idPrefix}-lever)`}
              strokeLinecap="round"
              strokeWidth="8.2"
            />
            <g data-lever-grip>
              <path
                d="M 121 52 C 129 47 138 42 148 40"
                fill="none"
                stroke="#4d5b60"
                strokeLinecap="round"
                strokeWidth="20"
              />
              <path
                d="M 121 49 C 129 44 138 40 147 38"
                fill="none"
                stroke={`url(#${idPrefix}-grip)`}
                strokeLinecap="round"
                strokeWidth="15"
              />
              <path
                d="M 127 44 C 134 40 140 38 145 37"
                fill="none"
                opacity="0.7"
                stroke="#fff"
                strokeLinecap="round"
                strokeWidth="2"
              />
              <path
                d="M 135 50 L 139 57"
                fill="none"
                opacity="0.65"
                stroke="#68767b"
                strokeWidth="1"
              />
            </g>
          </g>

          <circle cx={PIVOT.x} cy={PIVOT.y} fill="#45535a" r="17" />
          <circle cx={PIVOT.x} cy={PIVOT.y} fill={`url(#${idPrefix}-plate)`} r="13.2" stroke="#f6f4ef" strokeWidth="1.1" />
          <circle cx={PIVOT.x} cy={PIVOT.y} fill="#536168" r="7.6" />
          <circle cx={PIVOT.x - 0.8} cy={PIVOT.y - 1} fill={`url(#${idPrefix}-lever)`} r="5.1" />
          <path d={`M ${PIVOT.x - 3} ${PIVOT.y - 1} H ${PIVOT.x + 3}`} stroke="#66747a" strokeWidth="1" />
        </svg>
      </button>

      {hintVisible ? (
        <span aria-hidden="true" className="flush-lever-control__hint">
          Pull to switch the lights
        </span>
      ) : null}
    </div>
  )
}
