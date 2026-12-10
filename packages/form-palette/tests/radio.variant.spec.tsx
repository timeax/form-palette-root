// @vitest-environment jsdom

import * as React from "react";
import { describe, expect, it, vi } from "vitest";
import { render } from "@testing-library/react";

import { Form, InputField, registerCoreVariants } from "../src";

registerCoreVariants();

if (typeof globalThis.ResizeObserver === "undefined") {
   globalThis.ResizeObserver = class ResizeObserver {
      observe() {}
      unobserve() {}
      disconnect() {}
   };
}

describe("radio variant layout via InputField", () => {
   it("renders grid layout with columns when rendered through InputField", () => {
      const setMode = vi.fn();

      const { container } = render(
         <Form adapter="local" valueBag={{ folderMode: "child" }}>
            <InputField
               variant="radio"
               name="folderMode"
               label="Workspace folder"
               layout="grid"
               columns={2}
               value="child"
               options={[
                  {
                     value: "child",
                     label: "Create inside this folder",
                     description: "Create a new child directory.",
                  },
                  {
                     value: "direct",
                     label: "Use this folder directly",
                     description: "Use an empty folder or eligible Git checkout.",
                  },
               ]}
               optionClassName="rounded-lg border border-border p-3"
               onChange={({ value }) => {
                  if (value === "child" || value === "direct") setMode(value);
               }}
            />
         </Form>,
      );

      const group = container.querySelector('[data-slot="radio-group"]') as HTMLElement;
      expect(group).toBeTruthy();
      expect(group.className).toContain("grid");
      expect(group.className).not.toContain("flex-col");
      expect(group.style.gridTemplateColumns).toBe("repeat(2, minmax(0, 1fr))");
   });

   it("merges styles.variant with gridTemplateColumns and itemGapPx", () => {
      const { container } = render(
         <Form adapter="local" valueBag={{ plan: "free" }}>
            <InputField
               variant="radio"
               name="plan"
               label="Plan"
               layout="grid"
               columns={3}
               itemGapPx={16}
               styles={{ variant: { maxWidth: "720px" } }}
               options={[
                  { value: "free", label: "Free" },
                  { value: "pro", label: "Pro" },
                  { value: "team", label: "Team" },
               ]}
            />
         </Form>,
      );

      const group = container.querySelector('[data-slot="radio-group"]') as HTMLElement;
      expect(group).toBeTruthy();
      expect(group.style.gridTemplateColumns).toBe("repeat(3, minmax(0, 1fr))");
      expect(group.style.gap).toBe("16px");
      expect(group.style.maxWidth).toBe("720px");
   });

   it("preserves rowGap when layout is list and itemGapPx is set", () => {
      const { container } = render(
         <Form adapter="local" valueBag={{ plan: "free" }}>
            <InputField
               variant="radio"
               name="plan"
               label="Plan"
               layout="list"
               itemGapPx={10}
               options={[
                  { value: "free", label: "Free" },
                  { value: "pro", label: "Pro" },
               ]}
            />
         </Form>,
      );

      const group = container.querySelector('[data-slot="radio-group"]') as HTMLElement;
      expect(group).toBeTruthy();
      expect(group.className).toContain("flex-col");
      expect(group.style.rowGap).toBe("10px");
   });

   it("renders toggle-group grid layout with gridCols through InputField", () => {
      const { container } = render(
         <Form adapter="local" valueBag={{ view: "a" }}>
            <InputField
               variant="toggle-group"
               name="view"
               label="View"
               layout="grid"
               gridCols={2}
               options={[
                  { value: "a", label: "A" },
                  { value: "b", label: "B" },
               ]}
            />
         </Form>,
      );

      const group = container.querySelector('[data-slot="toggle-group"]') as HTMLElement;
      expect(group).toBeTruthy();
      expect(group.className).toContain("grid");
      expect(group.style.gridTemplateColumns).toBe("repeat(2, minmax(0, 1fr))");
   });
});
