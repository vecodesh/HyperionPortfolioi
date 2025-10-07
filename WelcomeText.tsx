import React from "react";

const WelcomeText: React.FC = () => {
  return (
    <div className="text-center py-8">
      <h1 className="text-4xl md:text-5xl font-bold text-blue-600 mb-4">
        Welcome to My Portfolio
      </h1>
      <p className="text-lg text-gray-600 max-w-2xl mx-auto">
        Discover my work and expertise in creating innovative digital solutions.
      </p>
    </div>
  );
};

export default WelcomeText;
