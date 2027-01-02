// The blows of the kampilan. cut: when the blade bites (seconds of the movement). from, to: the part of it that is played. next: from here the next blow may follow
export const CHAIN = [
  { m: 'combo', from: 0, to: .62, cut: [.17, .31], arc: .245, next: .42, rate: 1.1, dmg: 13, poise: 7, push: 24, side: 1 },
  { m: 'combo', from: .56, to: 1.16, cut: [.64, .78], arc: .70, next: .96, rate: 1.06, dmg: 15, poise: 8, push: 24, side: -1 },
  { m: 'light', from: 1.0, to: 1.72, cut: [1.19, 1.35], arc: 1.28, next: 1.5, rate: 1.05, dmg: 15, poise: 9, push: 30, side: 1 },
  { m: 'combo', from: 1.28, to: 2.6, cut: [1.53, 1.71], arc: 1.63, next: 2.12, rate: 1.1, dmg: 27, poise: 20, push: 60, side: -1, big: true }];
export const HEAVY = { m: 'heavy', from: .1, to: 1.42, cut: [.53, .68], arc: .61, next: 1.0, rate: 1.05, dmg: 34, poise: 34, push: 90, side: 1, big: true, heavy: true, cost: 26 };
export const MOONFALL = { m: 'pound', from: 0, to: 1.15, cut: [.28, .36], next: 1.1, rate: .72, dmg: 112, poise: 100, moon: true };
