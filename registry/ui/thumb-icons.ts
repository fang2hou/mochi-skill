import { createLucideIcon } from "lucide-react";

// From lucide-extended (https://github.com/applifted/lucide-extended), whose shapes come from Lucide.
//
// ISC License
//
// Copyright (c) 2026 Applifted
// Copyright (c) 2026 Lucide Icons and Contributors
//
// Permission to use, copy, modify, and/or distribute this software for any
// purpose with or without fee is hereby granted, provided that the above
// copyright notice and this permission notice appear in all copies.
//
// THE SOFTWARE IS PROVIDED "AS IS" AND THE AUTHOR DISCLAIMS ALL WARRANTIES
// WITH REGARD TO THIS SOFTWARE INCLUDING ALL IMPLIED WARRANTIES OF
// MERCHANTABILITY AND FITNESS. IN NO EVENT SHALL THE AUTHOR BE LIABLE FOR
// ANY SPECIAL, DIRECT, INDIRECT, OR CONSEQUENTIAL DAMAGES OR ANY DAMAGES
// WHATSOEVER RESULTING FROM LOSS OF USE, DATA OR PROFITS, WHETHER IN AN
// ACTION OF CONTRACT, NEGLIGENCE OR OTHER TORTIOUS ACTION, ARISING OUT OF
// OR IN CONNECTION WITH THE USE OR PERFORMANCE OF THIS SOFTWARE.

const filled = { fill: "currentColor", stroke: "none" } as const;

export const ThumbsUpFilledIcon = createLucideIcon("thumbs-up-filled", [
  [
    "path",
    {
      ...filled,
      key: "shape",
      d: "M6 23H4a3 3 0 0 1-3-3v-8a3 3 0 0 1 3-3h2zm6.013-22a4.13 4.13 0 0 1 3.958 5.115v.001L15.272 9h4.56a3 3 0 0 1 2.923 3.67l-.044.17-2.33 8A3 3 0 0 1 17.5 23H8V7.755l3.105-6.202c.172-.343.525-.558.908-.553",
    },
  ],
]);

export const ThumbsDownFilledIcon = createLucideIcon("thumbs-down-filled", [
  [
    "path",
    {
      ...filled,
      key: "shape",
      d: "m16 16.244-3.105 6.203a1 1 0 0 1-.907.553 4.13 4.13 0 0 1-3.958-5.12L8.729 15H4.17a3 3 0 0 1-2.95-2.463c-.084-.458-.06-.93.07-1.377l2.33-8 .078-.23A3 3 0 0 1 6.5 1H16zM20 1a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3h-2V1z",
    },
  ],
]);
