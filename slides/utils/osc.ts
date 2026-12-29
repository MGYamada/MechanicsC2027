// 第4回（振動）の図で使う解の式。角振動数は ω0 = 1 を単位にとる。

/** 減衰振動 ẍ + 2γẋ + ω0²x = 0 の解。初期条件は x(0) = a、ẋ(0) = v。 */
export function damped(gamma: number, a: number, v: number, w0 = 1): (t: number) => number {
  const d = w0 * w0 - gamma * gamma
  if (Math.abs(d) < 1e-9)
    return t => (a + (v + gamma * a) * t) * Math.exp(-gamma * t)
  if (d > 0) {
    const w1 = Math.sqrt(d)
    return t => Math.exp(-gamma * t) * (a * Math.cos(w1 * t) + ((v + gamma * a) / w1) * Math.sin(w1 * t))
  }
  const s = Math.sqrt(-d)
  const lp = -gamma + s
  const lm = -gamma - s
  const c1 = (v - lm * a) / (lp - lm)
  const c2 = (lp * a - v) / (lp - lm)
  return t => c1 * Math.exp(lp * t) + c2 * Math.exp(lm * t)
}

/** 強制振動 ẍ + 2γẋ + ω0²x = sin Ωt の定常振動 x = A sin(Ωt − δ) の振幅 A と位相の遅れ δ。 */
export function steady(gamma: number, W: number, w0 = 1): { A: number, delta: number } {
  const p = w0 * w0 - W * W
  const q = 2 * gamma * W
  return { A: 1 / Math.hypot(p, q), delta: Math.atan2(q, p) }
}
