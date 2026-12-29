// 第5回（位置エネルギーのグラフ）の図で使う関数。横軸・縦軸とも、単位のない量で表す。

/** 谷が1つの位置エネルギー（左は急、右はゆるやか）。極小は u = 1 で、値は 0。 */
export const well = (u: number) => (1 - Math.exp(-1.2 * (u - 1))) ** 2
export const dWell = (u: number) => 2.4 * (1 - Math.exp(-1.2 * (u - 1))) * Math.exp(-1.2 * (u - 1))

/** well(u) = e となる u（左側と右側）。0 < e < 1。 */
export function wellTurn(e: number): [number, number] {
  const s = Math.sqrt(e)
  return [1 - Math.log(1 + s) / 1.2, 1 - Math.log(1 - s) / 1.2]
}

/** 谷と山が1つずつある位置エネルギー。谷は u = 0（値 0）、山は u = 1（値 1）。 */
export const hill = (u: number) => u * u * (3 - 2 * u)
export const dHill = (u: number) => 6 * u * (1 - u)

/**
 * グラフの上にのせた球の中心。X = x0 + sx·u、Y = y0 − sy·f(u) で描いたグラフの、
 * 点 (X, Y) から、上向きの法線に沿って r だけ離れた点を返す。
 */
export function ballOn(x: number, y: number, slope: number, sx: number, sy: number, r: number): [number, number] {
  const tx = sx
  const ty = -sy * slope
  const L = Math.hypot(tx, ty)
  return [x + (ty / L) * r, y - (tx / L) * r]
}
