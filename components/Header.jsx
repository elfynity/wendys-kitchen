import Image from "next/image"
import Link from "next/link"
import { Container } from "./Container"


export const Header = () => {
  return(
  <>

    <Container 
      customClass="tanBG"
      pad="smlPad"
    >
      <header>

        <div id="slogan">
          <p>Don't cook! <br />Supper is on it's way.</p>
        </div>
      
        <Link id="logo" href="/">
          <Image
            src="/wendys-kitchen-logo.svg"
            alt="Wendys Kitchen Logo"
            width={688}
            height={391}
            priority
            unoptimized
            sizes="100vw"
            style={{
              width:'auto', 
              height:'250px'
            }}
          />
        </Link>

        <div id="links">
          <HeaderLink 
            icon="/icons/phone.svg" 
          />

          <HeaderLink 
            icon="/icons/instagram.svg" 
          />


        </div>

      </header>
    </Container> 

    <Container pad="smlPad">
      <div id="menu" className="buttonLink">
        <a href="#how">How it works</a>
        <a href="#meals">Meals</a>
        <a href="#timetable">Timetable</a>
        <a href="#pricing">Pricing</a>
        <a href="#order">Order Now</a>
      </div>
    </Container>

  </>
    
  )
}




const HeaderLink = ({icon}) => {
return(
  <>
     
    <a href="tel:+27767555354">

    <Image
      src={icon}
      alt="Call me"
      width={50}
      height={50}
      unoptimized
      sizes="100vw"
      style={{
        width:'auto', 
        height:'25px'
      }}
    />

  </a>
    

  </>
)

}