import React from "react";
import Card from "../card/Card.jsx";
import { cards } from "../../data/card.js";
import Title from "../../../../components/title/Title.jsx";

const Product = () => {
  return (
    <section className="bg-[#e9eef5] py-16">
      <div className="container mx-auto px-6 lg:px-12 text-center">
        <Title
          title="Featured Products"
          subTitle="Reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur. Excepteur sint occaecat cupidatat non proident."
        />

        <div className="flex flex-wrap justify-center gap-6">
          {cards.map((card) => (
            <Card key={card.id} {...card} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default Product;
