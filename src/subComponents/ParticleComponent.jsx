import styled from "styled-components";
import ConfigDark from "../config/particlesjs-config.json";
import ConfigLight from "../config/particlesjs-config-light.json";
import Particles, { ParticlesProvider } from "@tsparticles/react";
import { loadSlim } from "@tsparticles/slim";

const Box = styled.div`
  position: absolute;
  top: 0;
  right: 0;
  left: 0;
  bottom: 0;
  z-index: 0;
`;

const initParticles = async (engine) => {
  await loadSlim(engine);
};

const ParticlesComponent = (props) => {
  // Skip the effect on phones and for visitors who prefer reduced motion: saves battery and bandwidth.
  if (
    typeof window !== "undefined" &&
    window.matchMedia("(max-width: 599px), (prefers-reduced-motion: reduce)").matches
  ) {
    return null;
  }
  return (
    <ParticlesProvider init={initParticles}>
      <Box>
        <Particles
          id="tsparticles"
          style={{ position: "absolute", top: 0 }}
          options={props.theme === "light" ? ConfigLight : ConfigDark}
        />
      </Box>
    </ParticlesProvider>
  );
};

export default ParticlesComponent;
