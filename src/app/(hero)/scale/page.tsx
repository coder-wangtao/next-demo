import Hero from "@/components/hero";
import { Metadata } from "next";
import React from "react";

export const metadata: Metadata = {
  title: "Scale",
};

export default function Page() {
  return <Hero content="scale" />;
}
