
document.addEventListener('DOMContentLoaded', () => {


    if (window.gsap && window.ScrollTrigger) {
        gsap.registerPlugin(ScrollTrigger);
    }


    const lenis = new Lenis({
        duration: 2,
        direction: 'vertical',
        smoothWheel: true,
        smoothTouch: true
    })


    lenis.on('scroll', ScrollTrigger.update)

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000)
    })

    gsap.ticker.lagSmoothing(0);



    const container = document.querySelector('#container');
    const intros = document.querySelector('#intros');
    const video_1 = document.querySelector('.video_1');

    window.addEventListener('load', () => {

        const introPlayed = sessionStorage.getItem('introPlayed');

        if (!introPlayed) {
            container.classList.add('none');
            setTimeout(() => {
                sessionStorage.setItem('introPlayed', 'true');

                container.classList.remove('none');
                intros.classList.add('none');
                window.scrollTo(0, 0);
                ScrollTrigger.refresh();


            }, 9000);
            clearTimeout();

        }
       
        else {
            container.classList.remove('none');
            intros.classList.add('none');
            video_1.muted = true;
            window.scrollTo(0, 0);
            ScrollTrigger.refresh();
        }
    });
 



    const video0 = document.querySelector('.video0');
    const video1 = document.querySelector('.video1');
    const video2 = document.querySelector('.video2');
    const video2_5 = document.querySelector('.video2_5');

    const cardVideo1 = document.querySelector('.cardVideo1');
    const cardVideo2 = document.querySelector('.cardVideo2');
    const cardVideo3 = document.querySelector('.cardVideo3');

    let slider = document.querySelector('.slider');
    setInterval(() => {
        slider.style.transition = '1s ease-in-out'
        slider.append(slider.firstElementChild)
    }, 3000)

    clearInterval();

    const page1 = document.querySelector('.page1');
    video0.muted = true;

    page1.addEventListener('mouseenter', (e) => {
        video0.play();
    })


    video1.addEventListener('mouseenter', (e) => {
        video1.play();

    });

    video2.addEventListener('mouseenter', (e) => {
        video2.play();


    });
    video2_5.addEventListener('mouseenter', (e) => {
        video2_5.play();
    });

    cardVideo1.addEventListener('mouseenter', (e) => {
        cardVideo1.play();
    });

    cardVideo2.addEventListener('mouseenter', (e) => {
        cardVideo2.play();
    });

    cardVideo3.addEventListener('mouseenter', (e) => {
        cardVideo3.play();
    });

    const user = document.querySelector('.fa-user');
    user.addEventListener('click', (e) => {
        window.location.href = 'index2.html'
    })

    const bar = document.querySelector('.bar');
    const search = document.querySelector('#search');
    const header = document.querySelector('header');

    search.addEventListener('mouseenter', (e) => {

        bar.classList.remove('none');
        // search.classList.add('move')
        search.style.transform = 'translate(850%) rotate(80deg)'
        search.style.transition = '1s';

    })

    const explore = document.querySelectorAll('.crownbtn , .more');
    explore.forEach(explores => {
        explores.addEventListener('click', (e) => {
            explores.style.cursor = 'pointer';
            window.location.href = 'index1.html';
        });
    });

    const sections = document.querySelectorAll('.sectoin');
    sections.forEach(sec => {
        sec.querySelector('.title').addEventListener('click', () => {
            sections.forEach(s => {
                if (s !== sec) s.classList.remove('open');
            });

            // Toggle current
            sec.classList.toggle('open');
        });
    });

    const ruler = document.querySelector('.fa-ruler-combined');
    ruler.addEventListener('click', (e) => {
        window.location.href = 'index3.html'
    })

    const shoping = document.querySelector('.fa-cart-shopping')
    const cart = document.querySelector('.cart');
    let cartOpen = false;

    shoping.addEventListener('click', (e) => {
        cartOpen = !cartOpen
        if (cartOpen) {
            gsap.to(cart, {
                xPercent: -100,
                duration: 1,
                autoAlpha: 1,
                ease: "power4.out",
            });
        }
        else {
            gsap.to(cart, {
                xPercent: 0,
                duration: 0.8,
                autoAlpha: 0,
                ease: "power4.out",
            });
        };
    });

    const seprate = document.querySelector('.seprate');
    const display = document.querySelector('.display');
    const allCards = display.querySelectorAll('.card1, .card2, .card3, .card4, .card5, .card6 , .card7, .card8 , .card9');

    allCards.forEach(card => {
        card.style.cursor = 'pointer';
        card.addEventListener('click', () => {
            // e.preventDefault();
            // read data from the clicked card
            const imgSrc = card.querySelector('img')?.src || '';
            const title = card.querySelector('h1')?.innerText?.trim() || 'Product';
            const subtitle = card.querySelector('h3')?.innerText?.trim() || '';
            const text = card.innerText || '';
            const oldPrice = card.querySelector('.oldPrice')?.innerHTML || '';
            const off = card.querySelector('.off')?.innerHTML || '';
            const priceMatch = text.match(/₹\s?[\d,]+(?:\.\d+)?/);

            seprate.innerHTML = `
         <div class='headers' style="display: flex;flex-direction: column;
             align-items: center; text-align: center; font-size:5px; background-color: rgb(231, 226, 151);justify-content: center; height: 40px;" >
         <h1 class="first" style=" opacity: 0.7;">Shopping with us for the first time? Take 10% off.</h1>
         <h1 class='second none'>Free Delivery when you shop for 499 or more</h1>
          <h1 class='third none'>Your comfort matters. If something feels off, tell us @1800108600</h1>
         </div>
        <section class="product ">
        
            <div class="image">
                <img style="width: 500px; height: 500px;" src="${imgSrc}" alt="${title}">
                
                <div class="productInfo">
                    <hr>
                    <h1 style="color: whitesmoke;">Specification
                        <i style="cursor: pointer; float: right; color:gray;"
                            class="fa-solid fa-angle-down sl1"></i>
                    </h1>

                    <div style:'color:whitesmoke;' class="slideInfo1 none ">
                        <table>
                            <tr>
                                <td>Category</td>
                                <td style='padding-inline: 150px; color:whitesmoke;'>Running</td>
                            </tr>
                            <tr>
                                <td>Brand</td>
                                <td style='padding-inline: 150px; color:whitesmoke;'>VeloCrest</td>
                            </tr>
                            <tr>
                                <td>Color</td>
                                <td style='padding-inline: 150px; color:whitesmoke'>White</td>
                            </tr>
                            <tr>
                                <td>Gender</td>
                                <td style='padding-inline: 150px; color:whitesmoke;'>Male</td>
                            </tr>
                            <tr>
                                <td>Material</td>
                                <td style='padding-inline: 150px; color:whitesmoke;'>KNIT</td>
                            </tr>
                            <tr>
                                <td>Sole</td>
                                <td style='padding-inline: 150px; color:whitesmoke;'>TPR</td>
                            </tr>
                        </table>
                    </div>

                    <hr>
                    <div class="arrowOne">
                        <h1 style="color: whitesmoke;">Shipping
                            <i style="cursor: pointer; float: right; color: rgb(101, 98, 98);"
                                class="fa-solid fa-angle-down sl2"></i>
                        </h1>
                    </div>

                    <div class="slideInfo2 none">
                        <p style="opacity: 0.8;">Free shipping on order above Rs. 499</p>
                    </div>

                    <hr>

                    <div class="arrowTwo">
                        <h1 style="color:whitesmoke;">Other Information <i
                                style="cursor: pointer;  float: right; color: rgb(101, 98, 98);"
                                class="fa-solid fa-angle-down sl3"></i>
                        </h1>
                    </div>

                    <div class="slideInfo3 none">

                        <ol type="i" style="padding: 0; opacity: 0.9; color:gray">
                            <li>15 days Return</li>
                            <li>Manufactured & Marketed by: VeloCrest Footwears Limited</li>
                            <li style="width: 400px;">Customer Care Cell: Address same as Regd. Office.
                                Tel.: 18001092011,E-Mail:
                                Customercare@veloCrestfootwear.com Haryana</li>
                            <li>Cash on delivery available</li>
                        </ol>
                    </div>
                    <hr>
                </div> 
            </div>

            <div class="info">
                <h1>${title}</h1>
                <h3>${subtitle}</h3>
                <h3>${priceMatch}<span class="oldPrice" style="text-decoration:line-through; opacity:0.6; color: #6b7280; margin-left:8px;">${oldPrice}</span> 
                <span class="off"
                        style=" margin-left:8px;  color: #ff2d55;
  font-weight: bold;">${off}</span></h3>
                (MRP inclusive of all taxes)

                <br>
                <p><span style="  color: #b3b3b3;
  font-style: italic; opacity:0.7; margin-block:7px; display:block;">Crafted for Style and Built for Comfort</span></p>
                Available Sizes
                <span class="size">
                    <h4>6</h4>
                    <h4>7</h4>
                    <h4>8</h4>
                    <h4>9</h4>
                    <h4>10</h4>
                </span>
                Quantity
                <div class="quantity">

                    <button disabled class="minus"><i class="fa-solid fa-minus"></i></button>
                    <h2 class="num">1
                    </h2>
                    <button class="plus"><i class="fa-thin fa-plus"></i>
                    </button>
                </div>

                <div class="shop">
                    <button class='buyBtn'>Add to Cart</button>
                    <button class='notify'>Buy Now</button>
                </div>
                <hr>

                <div class="delivery">
                    <h1>Delivery & Return</h1>
                    <p>Learn About The Delivery Related Information.</p>
                    <input maxlength="6" type="text" placeholder=" PinCode"><span class="valid">Check</span>
                    <h6 style='color:green'; class="none">Delivered Within 5/7 Business Days </h6>
                </div>

                <div class="icon">
                    <div class="icon1" style="width:30px;">
                        <i style="font-size: 50px; opacity: 0.5;" class="fa-solid fa-hand-holding-dollar"></i>
                        <h5>pay On Delivery</h5>
                    </div>
                    <div class="icon2" style="width:30px;">

                        <i style="font-size: 50px; opacity: 0.5" class="fa-solid fa-cash-register"></i>
                        <h5>15 days Returnable</h5>
                    </div>

                    <div class="icon3" style="width:30px;">
                        <i style="font-size: 50px; opacity: 0.5" class="fa-solid fa-truck-fast"></i>
                        <h5>Free delivery upto </h5>
                    </div>
                </div>
            </div>
        </section>

      <h1 class="three">You May Also Like</h1>
      
        <section class="cords">
      

            <div class="cord">

                <div class="card1">
                    <img src="@ronniefieg announced @kith latest project with @asics teaming up for an expansive collection of @marvel inspired shoes_.jpeg"
                        alt="card1">

                    <div class="cardText1">
                        <h1>VeloCrest Originals</h1>
                        <h3>Athleo ATG 496 Comfortable </h3>
                        ₹3,499
                        <span style="text-decoration:line-through; opacity:0.6; margin-left:8px;">₹6,999</span>
                        <span style="display: inline; color:#24fb24; margin-left:8px; margin-bottom: 10px;">20%
                            OFF</span>
                        <br>
                        <span style="display: block; margin-top: 7px;">Available Sizes : 6 | 7 | 8 | 9 | 10</span>
                    </div>

                </div>

                <div class="card2">
                    <img src="Asics Gel Kayano 5.jpeg" alt="Card2">

                    <div class="cardText2">
                        <h1>VeloCrest Motion</h1>
                        <h3>Zephyr ZL 900 AirFlex Sneakers</h3>
                        ₹4,299
                        <span style="text-decoration:line-through; opacity:0.6; margin-left:8px;">₹7,499</span>
                        <span style="display: inline; color:#24fb24; margin-left:8px; margin-bottom: 10px;">25%
                            OFF</span>
                        <br>
                        <span style="display: block; margin-top: 7px;">Available Sizes : 7 | 8 | 9 | 10 | 11</span>
                    </div>
                </div>


                <div class="card3">
                    <img src="BijSMAAK sneaker boutique _ RESTOCK _ All 4 of the amazing Mizuno colorways just got restocked_ Go get them! _ Instagram.jpeg"
                        alt="card3">

                    <div class="cardText3">
                        <h1>VeloCrest Urban</h1>
                        <h3>TrailMax Pro Trek Edition</h3>
                        ₹5,199
                        <span style="text-decoration:line-through; opacity:0.6; margin-left:8px;">₹8,999</span>
                        <span style="display: inline; color:#24fb24; margin-left:8px; margin-bottom: 10px;">30%
                            OFF</span>
                        <br>
                        <span style="display: block; margin-top: 7px;">Available Sizes : 6 | 7 | 8 | 9</span>
                    </div>
                </div>

                <div class="card4">
                    <img src="Step and stand out in the new Bondi B3LS, where a hexagonal mesh upper and luxurious nubuck leather overlays come together in this Aloe Vera _ Succulent colourway_.jpeg"
                        alt="card4">

                    <div class="cardText4">
                        <h1>VeloCrest Elite</h1>
                        <h3>Phantom GX 01 Street Sport</h3>
                        ₹6,499
                        <span style="text-decoration:line-through; opacity:0.6; margin-left:8px;">₹9,999</span>
                        <span style="display: inline; color:#24fb24; margin-left:8px; margin-bottom: 10px;">35%
                            OFF</span>
                        <br>
                        <span style="display: block; margin-top: 7px;">Available Sizes : 7 | 8 | 9 | 10</span>
                    </div>
                </div>

                <div class="card5">
                    <img src="download (4).jpeg" alt="card5">
                    <div class="cardText5">
                        <h1>VeloCrest Airborne</h1>
                        <h3>CloudStep X Comfort Grip Edition</h3>
                        ₹3,899
                        <span style="text-decoration:line-through; opacity:0.6; margin-left:8px;">₹6,299</span>
                        <span style="display: inline; color:#24fb24; margin-left:8px; margin-bottom: 10px;">22%
                            OFF</span>
                        <br>
                        <span style="display: block; margin-top: 7px;">Available Sizes : 6 | 7 | 8 | 9 | 10</span>
                    </div>
                </div>

                <div class="card6"><img src="BSTN x New Balance 1906 10th Anniversary Exclusive.jpeg" alt="card6">
                    <div class="cardText6">
                        <h1>VeloCrest Pulse</h1>
                        <h3>NeoWave 5K RapidFlex Edition</h3>
                        ₹4,799
                        <span style="text-decoration:line-through; opacity:0.6; margin-left:8px;">₹7,199</span>
                        <span style="display: inline; color:#24fb24; margin-left:8px; margin-bottom: 10px;">28%
                            OFF</span>
                        <br>
                        <span style="display: block; margin-top: 7px;">Available Sizes : 7 | 8 | 9 | 10</span>
                    </div>
                </div>
            </div>
        </section>

  <style>

 .product {
       height: 150vh;
       margin-top: 100px;
       display: flex;
       flex-direction: row;
       color:gray;
       /* align-items: center; */
       justify-content: space-evenly;
       img {
           height: 500px;
       }

       .productInfo {
           margin-top: 100px;

           .slideInfo1 {
               opacity: 0.8;

           }

           td {
               margin-inline: 20px;
           }
       }

       .info {
       color:#fff;
           h1 {
           color: #ffffff;
               margin-bottom: 50px;
               width: 100%;
               opacity: 0.5;
           }

           h3 {
               font-size: 2rem;
               
                 color: #6b7280;
               margin: 6px 0;
           }

           h4 {
               font-size: 1rem;
               background-color: #483b3bb8;
               width: 50px;
               height: 40px;
               display: flex;
               align-items: center;
               justify-content: center;
               border-radius: 50%;
                cursor: pointer;
  transition: all 0.3s ease;
  color: white;
           }

           .size {
               display: flex;
               align-items: center;
               gap: 10px;

           }

           
.size h4:hover {
  background: linear-gradient(90deg, #c78b23ff, #6b4527ff);
  color: black;
  transform: translateY(-2px) scale(1.2);
  
}

.size h4.active {
  background: linear-gradient(90deg, #00ffa3, #00c3ff);
  color: red;
}

           h4:hover {

               background-color: rgb(106, 103, 103);
               color: rgb(255, 255, 255);
           }

           .quantity {
               display: flex;
               align-items: center;
               gap: 40px;
               border: 2px solid rgb(110, 73, 73);
               width: fit-content;
               padding: 5px 5px 3px 3px;
               border-radius: 10px;
               font-size: 1.2rem;
               margin-block: 10px;
               color: whitesmoke;

               h2 {
                   margin: 0;
               }

               button {
               color: whitesmoke;

                   margin: 0px;
                   cursor: pointer;
                   background-color: transparent;
                   border: none;
                   font-size: 2rem;
               }

           }

           .shop button {
               margin-top: 30px;
               padding-inline: 70px;
               padding-block: 13px;
               border-radius: 10px;
               font-size: 1rem;
               font-family: "Federant", serif;
               background-color: rgb(106, 103, 103);

               color: whitesmoke;
           }

           .shop button:hover {
               background-color: rgb(48, 45, 88);
               color: rgb(255, 255, 255);
           }

           .delivery {
               position: relative;

               p {
                   opacity: 0.5;
                   /* margin: 0px; */
               }

               h1 {
                   margin-bottom: 30px;
               }

               input {
                   font-size: 1rem;
                   padding-left: 5px;
                   height: 35px;
                   width: 350px;
                   border-radius: 10px;
                   color: rgb(0, 0, 0);
                   background-color: rgb(215, 208, 208);
                   outline: none;
                   border: 2px ridge gray;
               }
               
               .valid{
                   position: absolute;
                   right:26%;
                }
               span {
                   position: absolute;
                   color:whitesmoke;
                   right: 50%;
                   opacity: 0.8;
                   margin-top: 8px;
                   cursor: pointer;
                   /* bottom:2%; */
               }

               h6 {
                   font-size: 15px;
                   margin: 5px;
                   color: rgba(107, 106, 111, 1);

               }

           }

           .icon {
               width: 20rem;
               display: flex;
               flex-direction: row;
               align-items: center;
               justify-content: space-between;
               margin-top: 20px;
           }
       }
   }

   .three{
   margin-left:60px;
   color:white;
   font-size:3rem;
   }
   
   .cord.active {
       cursor: grabbing;
   }

   .cords {
       height: 100vh;
       width: 100vw;
       /* border: 2px solid black; */
       position: relative;
       overflow: hidden;
       user-select: none;

  

       .cord {
           display: flex;
           /* overflow-x: scroll; */
           white-space: nowrap;
           pointer-events: none;
           gap: 80px;
           flex-direction: row;
           width: 200vw;
           align-items: center;
           position: relative;
           color:white;
           margin-top: 70px;
           /* scroll-behavior: auto; */

           .card1 {
               height: 500px;
               width: 400px;
               border: 2px solid white;
               border-radius: 15px;
               background-color: rgba(101, 99, 98, 0.142);
               position: relative;
               margin-left: 40px;
               .cardText1 {
                   padding-inline: 5px;

                   h1 {
                       font-size: 20px;
                       margin-block: 5px;
                       opacity: 0.7;
                   }

                   h3 {
                       font-size: 25px;
                       margin-block: 10px;
                   }
               }
           }

           img {
               height: 65%;
               width: 100%;
               object-fit: cover;
               border-top-left-radius: 30px;
               border-top-right-radius: 30px;

           }

           .card2 {
               height: 500px;
               width: 400px;
               border: 2px solid white;
               border-radius: 30px;
               background-color: rgba(101, 99, 98, 0.142);

               .cardText2 {
                   padding-inline: 5px;

                   h1 {
                       font-size: 20px;
                       margin-block: 5px;
                       opacity: 0.7;
                   }

                   h3 {
                       font-size: 25px;
                       margin-block: 10px;
                   }
               }

           }

           .card3 {
               height: 500px;
               width: 400px;
               border: 2px solid white;
               border-radius: 30px;
               background-color: rgba(101, 99, 98, 0.142);

               .cardText3 {
                   padding-inline: 5px;

                   h1 {
                       font-size: 20px;
                       margin-block: 5px;
                       opacity: 0.7;
                   }

                   h3 {
                       font-size: 25px;
                       margin-block: 10px;
                   }
               }
           }

           .card4 {
               height: 500px;
               width: 400px;
               border: 2px solid white;
               border-radius: 30px;
               background-color: rgba(101, 99, 98, 0.142);
               /* margin-top: 150px; */

               .cardText4 {
                   padding-inline: 5px;

                   h1 {
                       font-size: 20px;
                       margin-block: 5px;
                       opacity: 0.7;
                   }

                   h3 {
                       font-size: 25px;
                       margin-block: 10px;
                   }
               }

           }

           .card5 {
               height: 500px;
               width: 400px;
               border: 2px solid white;
               border-radius: 30px;
               background-color: rgba(101, 99, 98, 0.142);
               /* margin-top: 150px; */

               .cardText5 {
                   padding-inline: 5px;

                   h1 {
                       font-size: 20px;
                       margin-block: 5px;
                       opacity: 0.7;
                   }

                   h3 {
                       font-size: 25px;
                       margin-block: 10px;
                   }
               }

           }

           .card6 {
               height: 500px;
               width: 400px;
               border: 2px solid white;
               border-radius: 30px;
               background-color: rgba(101, 99, 98, 0.142);
               /* margin-top: 150px; */

               .cardText6 {
                   padding-inline: 5px;

                   h1 {
                       font-size: 20px;
                       margin-block: 5px;
                       opacity: 0.7;
                   }

                   h3 {
                       font-size: 25px;
                       margin-block: 10px;
                   }
               }
           }

           .card7 {
               height: 500px;
               width: 400px;
               border: 2px solid white;
               border-radius: 30px;
               background-color: rgba(101, 99, 98, 0.142);
               margin-top: 150px;

               .cardText7 {
                   padding-inline: 5px;

                   h1 {
                       font-size: 20px;
                       margin-block: 5px;
                       opacity: 0.7;
                   }

                   h3 {
                       font-size: 25px;
                       margin-block: 10px;
                   }
               }
           }

           .card8 {
               height: 500px;
               width: 400px;
               border: 2px solid white;
               border-radius: 30px;
               background-color: rgba(101, 99, 98, 0.142);
               margin-top: 150px;

               .cardText8 {
                   padding-inline: 5px;

                   h1 {
                       font-size: 20px;
                       margin-block: 5px;
                       opacity: 0.7;
                   }

                   h3 {
                       font-size: 25px;
                       margin-block: 10px;
                   }
               }

           }

           .card9 {
               height: 500px;
               width: 400px;
               border: 2px solid white;
               border-radius: 30px;
               background-color: rgba(101, 99, 98, 0.142);
               margin-top: 150px;

               .cardText9 {
                   padding-inline: 5px;

                   h1 {
                       font-size: 20px;
                       margin-block: 5px;
                       opacity: 0.7;
                   }

                   h3 {
                       font-size: 25px;
                       margin-block: 10px;
                   }
               }
           }
       }
   }

    @media (max-width: 760px) {
    .seprate{
        padding-inline: 20px;
    }
    .headers{
        margin: 0px;
    }
    .product{
        height: 250vh;
        flex-direction: column;
        margin-top: 10px;
         
    }
    .topki{
        width: 300px;
        height: auto;
    }

    .three{
       margin-left:20px;
       color:white;
       font-size:2.5rem;
    }
    .delivery input{
        width: 100px;
    }
    .delivery  .valid{
          position: absolute;
          right: 0%;
    }
    .cord{
           margin-top: 10px;
    }
    .cords{
        overflow-x: scroll;
    }
    footer{
        flex-direction: column;
        align-items: center;
    }
    }
 
  </style>`;

            const size = document.querySelectorAll('h4');
            size.forEach(el => {
                el.addEventListener('click', () => {

                    size.forEach(s => {
                        s.style.textDecoration = 'none';
                        s.style.color = 'white';
                    });

                    el.style.textDecoration = 'overline';
                    el.style.color = 'red';
                });
            });

            const sl1 = document.querySelector('.sl1');
            const slideInfo1 = document.querySelector('.slideInfo1');
            const faangledown = document.querySelector('.fa-angle-down');
            sl1.addEventListener('click', (e) => {
                slideInfo1.classList.toggle('none')
                faangledown.classList.toggle('fa-angle-up')
            });

            const sl2 = document.querySelector('.sl2');
            const slideInfo2 = document.querySelector('.slideInfo2');
            const faangledown2 = document.querySelector('.arrowOne .fa-angle-down');
            sl2.addEventListener('click', (e) => {
                slideInfo2.classList.toggle('none');
                faangledown2.classList.toggle('fa-angle-up');
                sl2.style.transition = '1s ease-in-out'

            });

            const sl3 = document.querySelector('.sl3');
            const slideInfo3 = document.querySelector('.slideInfo3');
            const faangledown3 = document.querySelector('.arrowTwo .fa-angle-down');
            sl3.addEventListener('click', (e) => {
                slideInfo3.classList.toggle('none')
                faangledown3.classList.toggle('fa-angle-up')

            });

            const plus = document.querySelector('.plus');
            const minus = document.querySelector('.minus');
            const num = document.querySelector('.num');
            let count = 1;
            plus.addEventListener('click', (e) => {
                count++;
                num.innerHTML = `${count}`
                minus.disabled = false
                if (count <= 1) {
                    minus.disabled = true
                };

            });

            minus.addEventListener('click', (e) => {
                if (`${count}` <= 1) {
                    minus.disabled = true
                }
                count--;
                num.innerHTML = `${count}`
            });

            const valid = document.querySelector('.valid');
            const h6 = document.querySelector('.delivery h6');
            valid.addEventListener('click', (e) => {
                h6.classList.remove('none')
            })

            const cord = document.querySelector('.cords');

            let isDown = false;
            let startX = 0;
            let startScroll = 0;

            if (cord) {
                cord.addEventListener('mousedown', (e) => {
                    isDown = true;
                    cord.classList.add('active');
                    startX = e.clientX - cord.offsetLeft;
                    startScroll = cord.scrollLeft;
                });

                cord.addEventListener('mouseleave', () => {
                    isDown = false;
                    cord.classList.remove('active');
                });

                cord.addEventListener('mouseup', () => {
                    isDown = false;
                    cord.classList.remove('active');
                });

                cord.addEventListener('mousemove', (e) => {
                    if (!isDown) return;
                    e.preventDefault();
                    const x = e.pageX - cord.offsetLeft;
                    const walk = (x - startX) * 1.5;
                    cord.scrollLeft = startScroll - walk;
                    //   console.log(scrollLeft)
                });
            };

            display.classList.add('none');
            seprate.classList.remove('none');


            history.pushState(null, '', `?product=${encodeURIComponent(title.replace(/\s+/g, '-').toLowerCase())}`);



            Notification.requestPermission();
            (function () {
                emailjs.init("8ZlA5ORWvY38586kV");
            })();

            const notifyBtn = document.querySelector('.notify');
            if (notifyBtn) {
                notifyBtn.addEventListener('click', (e) => {
                    console.log('f')
                    if (Notification.permission !== 'granted') {
                        Notification.requestPermission();
                    }
                    if (Notification.permission === 'granted') {
                        new Notification('Order Placed', {
                            body: `${title} — Order initiation successful.`,
                            icon: 'https://cdn-icons-png.flaticon.com/512/833/833472.png'
                        });
                    }

                    emailjs.send('service_m3yv6na', 'template_e5934bd',
                    ).then(function (response) {
                        alert('Order Placed Successfully! Check your phone.');
                    }).catch((err) => {
                        console.error(err);
                        alert('Order failed. Try again.');
                    });
                });
            };



            const buyBtn = document.querySelector('.buyBtn');
            buyBtn.addEventListener('click', () => {
                // simple placeholder action
                alert(`${title} — added to cart.`);
                setTimeout(() => {
                    seprate.classList.add('none');
                    display.classList.remove('none');
                    seprate.innerHTML = '';
                }, 1000)
            });
        });



        window.addEventListener('popstate', () => {
            seprate.classList.add('none');
            display.classList.remove('none');
            seprate.innerHTML = '';
            // location.reload();
        });




    });

    const content0 = document.querySelector('.content0');

    const child0 = content0.querySelectorAll('h3 , p');

    child0.forEach(el => {
        el.addEventListener('mouseover', (e) => {
            el.style.textDecoration = 'underline';
        });
    });
    child0.forEach(el => {
        el.addEventListener('mouseleave', (e) => {
            el.style.textDecoration = 'none';
        });
    });



    const content1 = document.querySelector('.content1');
    const child1 = content1.querySelectorAll('h3 , p');
    child1.forEach(el => {
        el.addEventListener('mouseover', (e) => {
            el.style.textDecoration = 'underline';
        });
    });
    child1.forEach(el => {
        el.addEventListener('mouseleave', (e) => {
            el.style.textDecoration = 'none';
        });
    });

    const content2 = document.querySelector('.content2');
    const child2 = content2.querySelectorAll('h3 , p')
    child2.forEach(el => {
        el.addEventListener('mouseover', (e) => {
            el.style.textDecoration = 'underline';
        });
    });
    child2.forEach(el => {
        el.addEventListener('mouseleave', (e) => {
            el.style.textDecoration = 'none';
        });
    });





    const content3 = document.querySelector('.content3');
    const child3 = content3.querySelectorAll('h3 , p')
    child3.forEach(el => {
        el.addEventListener('mouseover', (e) => {
            el.style.textDecoration = 'underline';
        });
    });

    child3.forEach(el => {
        el.addEventListener('mouseleave', (e) => {
            el.style.textDecoration = 'none';
        });
    });




    header.addEventListener('mouseleave', (e) => {
        bar.classList.add('none')
        search.style.transform = ''
        search.style.transition = '1s';
    });

    // gsap.from('footer',{
    //   opacity:0,
    // ease:'power4.out',
    //    y:-80,
    //    scrollTrigger: {
    //     trigger:'.page9',
    //     scrub:2,
    //     start:'bottom 20%',
    //     end:'top top',
    //     markers:true,
    //    }
    // })



    gsap.to('.page2 h1', {
        duration: 2,
        opacity: 0.6,
        y: -100,
        scrollTrigger: {
            trigger: '.page2',
            scrub: true,
            start: 'top -10%',
            end: 'bottom bottom',
            scrub: 3
        }

    });

    ScrollTrigger.create({
        trigger: '.page7',
        start: 'top top',
        end: '+=200%',
        pin: true,
        anticipatePin: true,
        pinSpacing: false,
        scrub: 2,

    });

    gsap.to('.page2', {
        ease: 'power4.out'
    })
    ScrollTrigger.create({
        trigger: '.page2',
        start: 'top top',
        end: '+=200%',
        pin: true,
        anticipatePin: true,
        pinSpacing: false,
        scrub: 2,

    });

    ScrollTrigger.create({
        trigger: '.page3',
        start: 'top top',
        end: '+=100%',
        pin: true,
        anticipatePin: true,
        pinSpacing: false,
        scrub: 2,
    });

    gsap.from('.page5 .cards ,.one ', {
        autoAlpha: 0,
        yPercent: 5,
        ease: 'power4.out',
        scrollTrigger: {
            trigger: '.page5',
            start: 'top 60%',
            end: 'bottom bottom',
            // markers: true
        }
    });

    gsap.from('.page6 .cards ', {
        autoAlpha: 0,
        yPercent: 5,
        zIndex: 0,
        ease: 'power4.out',
        scrollTrigger: {
            trigger: '.page6',
            start: 'top 40%',
            end: 'bottom bottom',
            // markers: true
        }
    });


    gsap.from('.Ccard1 , .Ccard2 , .Ccard3', {
        borderRadius: 0,
        scrollTrigger: {
            trigger: '.page4',
            start: 'top 40%',
            end: 'bottom bottom',
            scrub: true,
            // markers: true
        }
    });

    const page5img = document.querySelectorAll('.page5 .cards img');

    gsap.from(page5img, {
        yPercent: -15,
        scrollTrigger: {
            trigger: '.page5',
            start: 'top 30%',
            end: 'bottom bottom',
            scrub: true,
            // markers: true
        }
    })

    const page6img = document.querySelectorAll('.page6 .cards img');

    gsap.from(page6img, {
        yPercent: -15,
        scrollTrigger: {
            trigger: '.page6',
            start: 'top 30%',
            end: 'bottom bottom',
            scrub: true,
            // markers: true
        }
    });

    gsap.to('.page4 .prime', {
        autoAlpha: 1,

        duration: 4,
        delay: 2,
        // scrollTrigger: {
        //     trigger: '.page4',
        //     start: 'top 5%',
        //     end: 'bottom bottom',
        //     scrub: true,
        //     // markers: true
        // },

    })
    // Shine interaction: trigger left->right shimmer when user hovers the .glow stripe
 

});