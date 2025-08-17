import React from "react";

interface IProps {
  content: string;
}
export default function Hero(props: IProps) {
  const { content } = props;
  return (
    <div className="bg-red-500 h-screen relative">
      <div className="absolute inset-0 -z-10">
        {/* <Image src={homeSrc} fill style={{ objectFit: "cover" }} alt="homeSrc" /> */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-950"> </div>
      </div>
      <div className="flex justify-center pt-48">
        <h1 className="text-white text-6xl">{content}</h1>
      </div>
    </div>
  );
}
