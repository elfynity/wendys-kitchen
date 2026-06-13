import Image from "next/image";
import { Container } from "@/components/Container";
import { NoShow } from "@/components/NoShow";


export default function Home() {
  return (
   <>

    <NoShow>
      <h2>Fresh cooked meals delivered to your door in Wsetville Durban.</h2>
    </NoShow>


   <Container wrap="textWrapper center">
    <h1>Freshly Prepared, Home-Cooked Meals Delivered to Your Door</h1>
    <p>Home cooked meals, cooked on the day, fresh from my kitchen to your door. Large portions made in a mom's kitchen with wholesome ingredients</p>
   </Container> 


    <Container id="how">
      <h2>How it works</h2>
      <p>Place your order before 6am, preferably the day before. </p>
    </Container>

    <Container id="meals">
      <h2>Our meal options</h2>
      <p>Chicken a la king, spaghetti Bolognaise, Butter Chicken Curry, Burgers, Potato Curry, Stiry Fry</p>
    </Container>

    <Container id="timetable">
      <h2>Delivery Timetable</h2>
      <p>5.30pm to 8pm, Mon & Thurs</p>
      <p>Monday - Chicken a la King</p>
      <p>Thursday - Spaghetti Bolognaise</p>
      <p>Saturday - Potato Mild Curry</p>
    </Container>

    <Container id="pricing">
      <h2>Prices</h2>
      <p>R90 per meal</p>
      <p>5 meals or more, R85 per meal</p>
    </Container>

    <Container id="order">
      <h2>Place your order</h2>
      <p>Whatsapp Wendy to place your order now.</p>
      <p>Place your order whatsapp button</p>
    </Container>




   </>
  );
}
