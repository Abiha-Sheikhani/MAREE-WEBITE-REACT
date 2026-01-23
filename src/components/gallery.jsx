import React from "react";
import { Row, Col, Card } from "antd";
import "../index.css";

import hello from "../assets/hello.jpg"
import project from "../assets/project.jpg"
import three from "../assets/3.jpg"
import  four from "../assets/4.jpg"
import five from "../assets/5.jpg"
import six from "../assets/6.jpg"
import seven from "../assets/7.jpg"
import eight from "../assets/8.jpg"
import  nine from "../assets/9.jpg"

const portfolioItems = [
  {
    id: 1,
    img: hello,
    title: "Main Home",
  },
  {
    id: 2,
    img: project,
    title: "Floating Portfolio",
  },
  {
    id: 3,
    img: three,
    title: "Portfolio Pinterest",
  },
   {
    id: 4,
    img: four,
    title: "Animated Slider",
  },
   {
    id: 5,
    img: five,
    title: "Portfolio Metro",
  },
   {
    id: 6,
    img: eight,
    title: "Portfolio Gallery",
  },
   {
    id: 7,
    img: hello,
    title: "Interactive Links",
  },
   {
    id: 8,
    img: eight,
    title: "Split Slider Showcase",
  },
   {
    id: 9,
    img: project,
    title: "Portfolio Corousel",
  },
];

const Gallery = () => {
  return (
    <div className="portfolio-container">
      <Row gutter={[16, 16]}>
        {portfolioItems.map((item) => (
          <Col xs={24} sm={12} md={8} key={item.id}>
            <Card className="portfolio-card">
              <div className="image-wrapper">
                <img src={item.img} alt={item.title} />
              </div>
              <h3 className="portfolio-title">{item.title}</h3>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};

export default Gallery;
