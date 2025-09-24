import React from 'react'
import App from '../../App'
import Component1 from './elements/component1'
import Component2 from './elements/component2'
import Component3 from './elements/component3.module'
import Component4 from './elements/component4'
import Component5 from './elements/component5'
import Component6 from './elements/component6'
function Homepage() {
  return (
    <div>
    <Component1/>
    <Component2/>
    <Component3/>
    <Component4/>
    {/* <Component5/> */}
    <Component6/>
    </div>
  )
}

export default Homepage