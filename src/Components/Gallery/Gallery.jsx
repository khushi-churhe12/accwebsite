import React from 'react'
import './Gallery.css'
import CommanHead from '../CommanHeading/CommanHead'
const Gallery = () => {
  return (
    <div>
       <CommanHead name='more in pictures'/>

      <div className="grid grid-cols-4 gap-4 gal">
        <div>
          <img src="https://plus.unsplash.com/premium_photo-1664303847960-586318f59035?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1074" alt="img1" />
        </div>
        <div>
          <img src="https://images.unsplash.com/photo-1484687742385-1249620c2687?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1121" alt="img2" />
        </div>
        <div> <img src="https://images.unsplash.com/photo-1521657142174-c7353dc830cd?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1171" alt="img3" />
        </div>
        <div> <img src="https://images.unsplash.com/photo-1563137391-0030ae24bc35?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1173" alt="img4" />
        </div>
        <div> <img src="https://images.unsplash.com/photo-1489008777659-ad1fc8e07097?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170" alt="img5" />
        </div>
        <div> <img src="https://images.unsplash.com/photo-1697196180794-be968e5c906f?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170" alt="img6" />
        </div>
        <div> <img src="https://images.unsplash.com/photo-1577885423577-c92821de82d4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1095" alt="img7" />
        </div>
        <div> <img src="https://images.unsplash.com/photo-1621966543850-0215893524c4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=1170" alt="img8" />
        </div>
      </div>
    </div>
  )
}

export default Gallery
