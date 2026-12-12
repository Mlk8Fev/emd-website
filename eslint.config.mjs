import nextConfig from "eslint-config-next";

const config = [
  ...nextConfig,
  {
    ignores: ["prisma/scripts/**"],
  },
];

export default config;
