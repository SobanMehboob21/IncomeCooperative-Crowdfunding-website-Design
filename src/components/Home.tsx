import React, { useRef, useState } from "react";
// Import Swiper React components
import { Swiper, SwiperSlide } from "swiper/react";

// Import Swiper styles
import "swiper/css";
import "swiper/css/scrollbar";

import { Container, Row, Col } from "react-bootstrap";

// import required modules
import { Scrollbar } from "swiper/modules";
import logo from "../assests/logo.webp";
import h__img__1 from "../assests/himg__1.webp";
import h__img__2 from "../assests/himg__2.webp";
import h__img__3 from "../assests/himg__3.webp";
import h__img__4 from "../assests/himg__4.webp";
import t__1 from "../assests/tesimonial__1.webp";
import t__2 from "../assests/tesimonial__2.webp";
import t__3 from "../assests/tesimonial__3.webp";
import t__4 from "../assests/tesimonial__4.webp";
import t__5 from "../assests/tesimonial__5.webp";
import t__6 from "../assests/tesimonial__6.webp";
import hero__bg from "../assests/bg-heroo.png";
import sys__1 from "../assests/system__1.webp";
import sys__2 from "../assests/system__2.webp";
import getStartBg from "../assests/get__started__img.webp";
import glow from "../assests/glow.webp";
import m__1 from "../assests/member__1.webp";

import "../stylesheet/Home.css";

export const Home = () => {
  return (
    <>
      <section className="header">
        <div className="container">
          <div className="row">
            <div className="col-lg-12">
              <div className="header__items">
                <div className="header__logo">
                  <a href="">
                    <img className="header__logo__img" src={logo} />
                  </a>
                </div>
                <div className="header__items__links">
                  <ul>
                    <li>
                      <a href="#">Home</a>
                    </li>
                    <li>
                      <a href="#">How It Works </a>
                    </li>
                    <li>
                      <a href="#">Blogs</a>
                    </li>
                  </ul>
                </div>
                <div className="header__btn">
                  <button className="d__btn">Join In</button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="hero">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-12 p-0">
              <div className="hero__content">
                <p className="hero__content__heading">
                  Daily Income Through Cooperative{" "}
                  <span className="hero__content__heading__span">
                    Crowdfunding
                  </span>
                </p>
                <p className="hero__content__sub__heading">
                  Join a global system that helps you pay bills, crush debt, and
                  support causes — while building sustainable income for life.
                </p>
                <div className="hero__content__btn">
                  <button className="p__btn">
                    Get Started <i className="ri-arrow-right-up-line"></i>
                  </button>
                </div>
              </div>

              <div className="h__img">
                <img className="h__image" src={h__img__1} />
                <img className="h__image" src={h__img__2} />
                <img className="h__image" src={h__img__3} />
                <img className="h__image" src={h__img__4} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="system main__padding">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-6">
              <div className="sys__img__1">
                <img className="sys__1__image" src={sys__1} />
              </div>
            </div>
            <div className="col-lg-6">
              <div className="sys__1__content">
                <p className="sys__content__heading">
                  The Most Rewarding System Ever Built
                </p>
                <p className="sys__content__text">
                  Coop was built, from the very first keystroke to the final
                  design, with YOU in mind—to ensure you receive maximum
                  benefits and have access to your money exactly when you need
                  it most.
                </p>
                <div className="sys__content__points">
                  <ul>
                    <li>
                      <i className="ri-check-line"></i> Start Earning
                      Immediately – Get Paid Every Day
                    </li>
                    <li>
                      <i className="ri-check-line"></i> Start Earning
                      Immediately – Get Paid Every Day
                    </li>
                    <li>
                      <i className="ri-check-line"></i> Start Earning
                      Immediately – Get Paid Every Day
                    </li>
                    <li>
                      <i className="ri-check-line"></i> Start Earning
                      Immediately – Get Paid Every Day
                    </li>
                    <li>
                      <i className="ri-check-line"></i> Start Earning
                      Immediately – Get Paid Every Day
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="system main__padding">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-6">
              <div className="sys__1__content">
                <p className="sys__content__heading">
                  The Most Rewarding System Ever Built
                </p>
                <p className="sys__content__text">
                  Coop was built, from the very first keystroke to the final
                  design, with YOU in mind—to ensure you receive maximum
                  benefits and have access to your money exactly when you need
                  it most.
                </p>
                <div className="sys__content__points">
                  <ul>
                    <li>
                      <i className="ri-check-line"></i> Start Earning
                      Immediately – Get Paid Every Day
                    </li>
                    <li>
                      <i className="ri-check-line"></i> Start Earning
                      Immediately – Get Paid Every Day
                    </li>
                    <li>
                      <i className="ri-check-line"></i> Start Earning
                      Immediately – Get Paid Every Day
                    </li>
                    <li>
                      <i className="ri-check-line"></i> Start Earning
                      Immediately – Get Paid Every Day
                    </li>
                    <li>
                      <i className="ri-check-line"></i> Start Earning
                      Immediately – Get Paid Every Day
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            <div className="col-lg-6">
              <div className="sys__img__1">
                <img className="sys__1__image" src={sys__2} />
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="glow__part main__padding">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-8">
              <div className="glow__main__heading">
                <span>Why Become</span> a Part of Coopc?
              </div>
            </div>
            <div className="col-lg-4">
              <div className="glow__Sub__heading">
                Join us and discover how CoopC is your gateway to global
                Cooperative Universal Income Replacement and financial
                empowerment.
              </div>
            </div>

            <div className="col-lg-4">
              <div className="box__Wrap">
                <div className="box">
                  <p className="box__num">01</p>
                  <div className="box__contenet">
                    <p className="box__heading">Become a CoopC Member</p>
                    <p className="box__text">
                      Unlock life-changing income through the power of
                      cooperative giving.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="box__Wrap">
                <div className="box">
                  <p className="box__num mid">02</p>
                  <div className="box__contenet">
                    <p className="box__heading">Become a CoopC Member</p>
                    <p className="box__text">
                      Unlock life-changing income through the power of
                      cooperative giving.
                    </p>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="box__Wrap">
                <div className="box">
                  <p className="box__num">03</p>
                  <div className="box__contenet">
                    <p className="box__heading">Become a CoopC Member</p>
                    <p className="box__text">
                      Unlock life-changing income through the power of
                      cooperative giving.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="about__us main__padding">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-8">
              <div className="memebers">
                <div className="mem__heading">
                  We Don’t Just Dream — We Build Your Future.
                </div>

                <div className="members__wrap">
                  <div className="avatars">
                    <img className="m__image" src={m__1} />
                    <img className="m__image" src={m__1} />
                    <img className="m__image" src={m__1} />
                  </div>
                  <div className="profile__data">
                    <div className="avatars__data">50k+ Members</div>
                    <div className="more__daata">around the world</div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="about__expenses__wrap">
                <div className="expenses__text c__margin">
                  Imagine a life where financial stress no longer holds you back
                  — where your bills are paid with ease, your dreams are finally
                  within reach, and you're empowered to support your family,
                  community, and others on the same journey
                </div>
                <div className="icon__text c__margin">
                  <i className="ri-database-2-line"></i> Pay Your Monthly
                  Expenses
                </div>

                <div className="fund__Wrap">
                  <div className="icon">
                    <i className="ri-money-euro-circle-line"></i>{" "}
                  </div>
                  <div className="wrap__content__wrap">
                    <div className="icon__text__heading">
                      Fund Your Best Life
                    </div>
                    <div className="fund__text">
                      Have the freedom to follow your passions, support your
                      lifestyle
                    </div>
                    <div className="fund__btn">
                      <button className="p__btn">
                        Explore More <i className="ri-arrow-right-line"></i>
                      </button>
                    </div>
                  </div>
                </div>

                <div className="icon__text c__margin">
                  <i className="ri-heart-line"></i> Support Others You Care
                  About
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="reason glow__part main__padding">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-8">
              <div className="glow__main__heading">
                <span>Why Become</span> a Part of Coopc?
              </div>
            </div>
            <div className="col-lg-4">
              <div className="glow__Sub__heading">
                Join us and discover how CoopC is your gateway to global
                Cooperative Universal Income Replacement and financial
                empowerment.
              </div>
            </div>

            <div className="col-lg-4">
              <div className="box__Wrap">
                <div className="reason__box">
                  <div className="reason__icon">
                    <i className="ri-lightbulb-line"></i>
                  </div>
                  <div className="reason__Text">
                    <div className="reas__text text__width">
                      Do It With Friends & Family
                    </div>
                    <div className="reas__btn">
                      <button className="r__btn">
                        <i className="ri-arrow-right-up-line"></i>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="box__Wrap">
                <div className="reason__box change__bg">
                  <div className="reason__icon">
                    <i className="ri-lightbulb-line"></i>
                  </div>
                  <div className="reason__Text_wrap">
                    <div className="reas__text">
                      Earn Incredible Daily Income
                    </div>
                    <div className="res__sub__text">
                      Experience a powerful, predictable income
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="box__Wrap">
                <div className="reason__box change__bg">
                  <div className="reason__icon">
                    <i className="ri-lightbulb-line"></i>
                  </div>
                  <div className="reason__Text_wrap">
                    <div className="reas__text">
                      Earn Incredible Daily Income
                    </div>
                    <div className="res__sub__text">
                      Experience a powerful, predictable income
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="testimonial main__padding">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-8">
              <div className="testimonial__content__heading">
                Testimonials from{" "}
                <span className="testimonial__content__heading__span">
                  Our Members
                </span>
              </div>
            </div>
            <div className="col-lg-4">
              <div className="testimonial__content__subheading">
                Every day, thousands of members from all walks of life are
                unlocking daily income, gaining financial freedom, and helping
                others do the same.
              </div>
            </div>
          </div>

          <div className="row">
            <div className="col-lg-12">
              <div className="testimonial__swiper__wrap box__Wrap">
                <Swiper
                  scrollbar={{ draggable: true }}
                  modules={[Scrollbar]}
                  className="mySwiper"
                >
                  <SwiperSlide>
                    <div className="image-grid">
                      <div className="div1 grid__wrap">
                        <img src={t__1} alt="1" />
                        <div className="grid__btn">
                          <button className="image__grid__btn">
                            <i className="ri-play-large-fill"></i>
                          </button>
                        </div>
                      </div>
                      <div className="div2 grid__wrap">
                        <img src={t__2} alt="2" />
                        <div className="grid__btn">
                          <button className="image__grid__btn">
                            <i className="ri-play-large-fill"></i>
                          </button>
                        </div>
                      </div>
                      <div className="div3 grid__wrap">
                        <img src={t__3} alt="3" />
                        <div className="grid__btn">
                          <button className="image__grid__btn">
                            <i className="ri-play-large-fill"></i>
                          </button>
                        </div>
                      </div>
                      <div className="div4 grid__wrap">
                        <img src={t__4} alt="4" />

                        <div className="grid__btn">
                          <button className="image__grid__btn">
                            <i className="ri-play-large-fill"></i>
                          </button>
                        </div>
                      </div>
                      <div className="div5 grid__wrap">
                        <img src={t__5} alt="5" />
                        <div className="grid__btn">
                          <button className="image__grid__btn">
                            <i className="ri-play-large-fill"></i>
                          </button>
                        </div>
                      </div>
                      <div className="div6 grid__wrap">
                        <img src={t__6} alt="6" />
                        <div className="grid__btn">
                          <button className="image__grid__btn">
                            <i className="ri-play-large-fill"></i>
                          </button>
                        </div>
                      </div>
                    </div>
                  </SwiperSlide>

                  <SwiperSlide>Slide 2</SwiperSlide>
                  <SwiperSlide>Slide 3</SwiperSlide>
                </Swiper>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="get__start main__padding">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-12">
              <div className="get__start_Wrap">

                <div className="get__start__Wrap__img">
                  <img src={getStartBg} />
                  </div>
                <div className="get__start__content">
                  <p className="get__start__heading">
                    Ready to Build Your Daily Income and Impact the World?
                  </p>
                  <p className="get__start__text">
                    Whether you're starting fresh, cleaning up years of chaos,
                    or ready to scale with confidence—Prospera is here to walk
                    with you, not over you.
                  </p>
                  <div className="hero__content__btn">
                    <button className="p__btn">
                      Get Started <i className="ri-arrow-right-up-line"></i>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="footer main__padding">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-12">
              <div className="footer__Wrap">
                <div className="footer__logo">
                  <img className="logo__img__f" src={logo} />
                </div>
                <div className="footer__items__links">
                  <ul>
                    <li>
                      <a href="#">Home</a>
                    </li>
                    <li>
                      <a href="#">About Us </a>
                    </li>
                    <li>
                      <a href="#">How It Works</a>
                    </li>
                    <li>
                      <a href="#">FAQ</a>
                    </li>
                    <li>
                      <a href="#">Contact</a>
                    </li>
                  </ul>
                </div>
                <div className="footer____links">
                  <ul>
                    <li>
                      <a href="#">
                        <i className="ri-google-fill"></i>
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i className="ri-google-fill"></i>
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i className="ri-google-fill"></i>
                      </a>
                    </li>
                    <li>
                      <a href="#">
                        <i className="ri-google-fill"></i>
                      </a>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="c__R">
        <div className="container-fluid">
          <div className="row">
            <div className="col-lg-12">
              <div className="f__l__wrap">
                <div className="copy__righ">
                  ©2025 CoopC. All Rights Reserved
                </div>
                <div className="f__lp__links">
                  <a className="f__margin" href="">
                    Privacy Policy
                  </a>
                  <a href="">Terms & Conditions</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};
