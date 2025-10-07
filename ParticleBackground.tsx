import React from "react";

interface ParticleBackgroundProps {
  className?: string;
}

export default function ParticleBackground({ className = "" }: ParticleBackgroundProps) {
  return (
    <div className={`absolute inset-0 bg-gradient-to-br from-gray-50 to-white ${className}`} />
  );
}
