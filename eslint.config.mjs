import nextConfig from "eslint-config-next";

export default [
  ...nextConfig,
  {
    rules: {
      "react/jsx-no-target-blank": "off"
    }
  }
];
