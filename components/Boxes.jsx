const Box = ({children, title, price=""}) => {



return(
  <>
  <div className="box">
    <h3>{title}</h3>
    {children}
    {price && <p className="headingP" >{price}</p>}
  </div>  
  </>
)
}



export const Timetable = () => {
return(
  <>

 
  <div className="boxes">
    <Box title="Monday" >
      <ul>
        <li>Chicken a la King</li>
        <li>Dessert of the day</li>
        <li>Smoothie </li>
      </ul>
    </Box>

    <Box title="Thursday">
      <ul>
        <li>Spaghetti Bolognaise</li>
        <li>Dessert of the day</li>
        <li>Smoothie </li>
      </ul>
    </Box>

    <Box title="Saturday">
      <ul>
        <li>Mild Potato Curry</li>
        <li>Dessert of the day</li>
        <li>Smoothie </li>
      </ul>
    </Box>
  </div> 


    
  </>
)
}