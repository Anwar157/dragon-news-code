import React from "react";
import { Outlet } from "react-router";
import Header from "../components/Header";
import Latest from "../components/latestNews/Latest";

const HomeLayout = () => {
  return (
    <div>
      <header>
        <Header />
      </header>
      <section className="w-11/12 mx-auto">
        <Latest></Latest>
      </section>
      <main>
        <section className="left_nav"></section>
        <section className="main">
          <Outlet></Outlet>
        </section>
        <section className="right_dev"></section>
      </main>
    </div>
  );
};

export default HomeLayout;
