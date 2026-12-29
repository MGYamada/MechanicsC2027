// 図（SVG）を描くための補助関数

export type Fn = (t: number) => number
export type Pt = [number, number]

/** 関数 f のグラフを折れ線のパスにする。X, Y は値から画面座標への変換。 */
export function fnPath(f: Fn, t0: number, t1: number, X: Fn, Y: Fn, n = 80): string {
  let d = ''
  for (let i = 0; i <= n; i++) {
    const t = t0 + ((t1 - t0) * i) / n
    d += `${i ? 'L' : 'M'}${X(t).toFixed(1)} ${Y(f(t)).toFixed(1)} `
  }
  return d
}

/** 関数 f のグラフと横軸（値 0）で囲まれた領域のパス。 */
export function areaPath(f: Fn, t0: number, t1: number, X: Fn, Y: Fn, n = 60): string {
  return `${fnPath(f, t0, t1, X, Y, n)}L${X(t1).toFixed(1)} ${Y(0).toFixed(1)} L${X(t0).toFixed(1)} ${Y(0).toFixed(1)} Z`
}

/** 3次ベジエ曲線上の点（0 <= s <= 1）。 */
export function bez(p: Pt[], s: number): Pt {
  const u = 1 - s
  const c = [u * u * u, 3 * u * u * s, 3 * u * s * s, s * s * s]
  return [0, 1].map(k => c[0] * p[0][k] + c[1] * p[1][k] + c[2] * p[2][k] + c[3] * p[3][k]) as Pt
}

/** 3次ベジエ曲線の単位接線ベクトル。 */
export function bezTan(p: Pt[], s: number): Pt {
  const u = 1 - s
  const d = [0, 1].map(k =>
    3 * u * u * (p[1][k] - p[0][k]) + 6 * u * s * (p[2][k] - p[1][k]) + 3 * s * s * (p[3][k] - p[2][k]),
  )
  const L = Math.hypot(d[0], d[1]) || 1
  return [d[0] / L, d[1] / L]
}

/** 3次ベジエ曲線の一部（s0 から s1 まで）を折れ線のパスにする。 */
export function bezPath(p: Pt[], s0 = 0, s1 = 1, n = 60): string {
  let d = ''
  for (let i = 0; i <= n; i++) {
    const [x, y] = bez(p, s0 + ((s1 - s0) * i) / n)
    d += `${i ? 'L' : 'M'}${x.toFixed(1)} ${y.toFixed(1)} `
  }
  return d
}

/** 中心 (cx, cy)、半径 r の円弧（角度は度、反時計回りを正、画面の y は下向き）。 */
export function arcPath(cx: number, cy: number, r: number, a0: number, a1: number, n = 48): string {
  let d = ''
  for (let i = 0; i <= n; i++) {
    const a = ((a0 + ((a1 - a0) * i) / n) * Math.PI) / 180
    d += `${i ? 'L' : 'M'}${(cx + r * Math.cos(a)).toFixed(1)} ${(cy - r * Math.sin(a)).toFixed(1)} `
  }
  return d
}
