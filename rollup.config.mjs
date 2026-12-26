import { getBabelInputPlugin, getBabelOutputPlugin } from "@rollup/plugin-babel";
import commonjs from "@rollup/plugin-commonjs";
import json from "@rollup/plugin-json";
import nodeResolve from "@rollup/plugin-node-resolve";
import terser from "@rollup/plugin-terser";
import typescript from "@rollup/plugin-typescript";
import serve from "rollup-plugin-serve";
import ignore from "./rollup-plugins/rollup-ignore-plugin.js";
import removeStaleBuilds from "./rollup-plugins/rollup-remove-stale-builds-plugin.js";
import pkg from "./package.json";

const IGNORED_FILES = [
  "@material/mwc-notched-outline/mwc-notched-outline.js",
  "@material/mwc-ripple/mwc-ripple.js",
  "@material/mwc-list/mwc-list.js",
  "@material/mwc-list/mwc-list-item.js",
  "@material/mwc-menu/mwc-menu.js",
  "@material/mwc-menu/mwc-menu-surface.js",
  "@material/mwc-icon/mwc-icon.js",
];

const dev = process.env.ROLLUP_WATCH;

const serveOptions = {
  contentBase: ["./dist"],
  host: "0.0.0.0",
  port: 4000,
  allowCrossOrigin: true,
  headers: {
    "Access-Control-Allow-Origin": "*",
  },
};

const createPlugins = ({ serveDist, outDir = "dist" }) => [
  ignore({
    files: IGNORED_FILES.map((file) => require.resolve(file)),
  }),
  typescript({
    declaration: false,
    outDir,
  }),
  nodeResolve(),
  json(),
  commonjs(),
  getBabelInputPlugin({
    babelHelpers: "bundled",
  }),
  getBabelOutputPlugin({
    presets: [
      [
        "@babel/preset-env",
        {
          modules: false,
        },
      ],
    ],
    compact: true,
  }),
  ...(dev ? (serveDist ? [serve(serveOptions)] : []) : [terser()]),
];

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
      ...createPlugins({ serveDist: false, outDir: PANEL_DIR }),
    ],
  },
  {
    input: "src/hub.ts",
    output: {
      dir: "dist",
      format: "es",
      inlineDynamicImports: true,
    },
    plugins: createPlugins({ serveDist: true }),
    moduleContext: (id) => {
      const thisAsWindowForModules = [
        "node_modules/@formatjs/intl-utils/lib/src/diff.js",
        "node_modules/@formatjs/intl-utils/lib/src/resolve-locale.js",
      ];
      if (thisAsWindowForModules.some((id_) => id.trimRight().endsWith(id_))) {
        return "window";
      }
    },
  },
];
