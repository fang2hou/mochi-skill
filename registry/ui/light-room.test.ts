import { expect, test } from "bun:test";
import { lightRoom, type Rim } from "./light-room";

const control = { left: 100, top: 100, right: 120, bottom: 120 };
const rim = (box: Partial<Rim["box"]>, rest: Partial<Rim> = {}): Rim => ({
  box: { left: 0, top: 0, right: 500, bottom: 500, ...box },
  cutsX: true,
  cutsY: true,
  scrollsX: false,
  scrollsY: false,
  ...rest,
});

test("far edges leave the light its whole reach", () => {
  const room = lightRoom(control, [rim({})], 16);
  expect(room).toEqual({
    left: 16,
    top: 16,
    right: 16,
    bottom: 16,
    short: false,
  });
});

test("an edge the control stands at does not cut the light", () => {
  const room = lightRoom(control, [rim({ left: 100 })], 16);
  expect(room).toMatchObject({ left: 16, short: true });
});

test("the edge of what scrolls does", () => {
  const room = lightRoom(control, [rim({ top: 96 }, { scrollsY: true })], 16);
  expect(room).toMatchObject({ top: 4, short: false });
});

test("so does an edge that cuts the control itself", () => {
  const room = lightRoom(control, [rim({ bottom: 110 })], 16);
  expect(room).toMatchObject({ bottom: -10, short: false });
});
