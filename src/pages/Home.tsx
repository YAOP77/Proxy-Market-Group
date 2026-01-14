import React from "react";
import { Header } from "../components/header";
import { Features } from "../components/features";
import { About } from "../components/about";
import { Services } from "../components/services";
import { Gallery } from "../components/gallery";
import { Franchise } from "../components/franchise";
import { Contact } from "../components/contact";
import type { LandingPageData } from "../types";

interface HomeProps {
  data: LandingPageData;
}

export const Home: React.FC<HomeProps> = ({ data }) => {
  return (
    <>
      <Header data={data.Header} />
      <Features data={data.Features} />
      <About data={data.About} />
      <Services data={data.Services} />
      <Gallery data={data.Gallery} />
      <Franchise />
      <Contact data={data.Contact} />
    </>
  );
};
