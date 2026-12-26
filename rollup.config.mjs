import commonjs from "@rollup/plugin-commonjs";
import json from "@rollup/plugin-json";
import nodeResolve from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import typescript from "@rollup/plugin-typescript";
import removeStaleBuilds from "./rollup-plugins/rollup-remove-stale-builds-plugin.js";
import pkg from "./package.json";

const dev = process.env.ROLLUP_WATCH;

const PANEL_DIR = "custom_components/hub_dashboard/frontend";
const PANEL_FILE = `hub-dashboard-${pkg.version}.js`;

export default [
  {
    input: "src/panel/hd-panel.ts",
    output: {
      dir: PANEL_DIR,
      entryFileNames: PANEL_FILE,
      format: "es",
      inlineDynamicImports: true,
    },
    plugins: [
      removeStaleBuilds({ dir: PANEL_DIR, pattern: /^hub-dashboard-.*\.js$/, keep: PANEL_FILE }),
      typescript({ declaration: false, outDir: PANEL_DIR }),
      nodeResolve(),
      json(),
      commonjs(),
      ...(dev ? [] : [terser()]),
    ],
  },
];
