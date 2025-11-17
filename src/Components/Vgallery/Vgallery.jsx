import React from 'react'
import './Vgallery.css'
import CommanHead from '../CommanHeading/CommanHead'
const Vgallery = () => {
  return (
    <div className='p-5'>
       <CommanHead name='See more videos here'/>

      <div className='flex vg'>
       <iframe  className='vg1' width="560" height="315" src="https://www.youtube.com/embed/7u795_KiMI8?si=BTHRSSdpc6Qp9BK9" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
       <iframe className='vg1' width="560" height="315" src="https://www.youtube.com/embed/o6wx_UwB4AA?si=na4fmlU4bmxmEyCO" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
       <iframe  className='vg1'width="560" height="315" src="https://www.youtube.com/embed/kNjhuq9eT0M?si=DvPCAQIfycjEpLqG" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
       <iframe className='vg1' width="560" height="315" src="https://www.youtube.com/embed/7SdFzeTZpYI?si=2gWggXm0Q17MiPiH" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
       </div>
      <div className='flex vg'>
        <iframe className='vg1'width="560" height="315" src="https://www.youtube.com/embed/RncHTbqfEio?si=wHlgsMrrS24I7YLh" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
       <iframe className='vg1'width="560" height="315" src="https://www.youtube.com/embed/jpuSq_CMb1U?si=ogz1RSXu1lpUU5TH" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
       <iframe className='vg1'width="560" height="315" src="https://www.youtube.com/embed/MY5SatbZMAo?si=6Um_2fu8aqPaWf0F" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
       <iframe className='vg1' width="560" height="315" src="https://www.youtube.com/embed/Hu4Yvq-g7_Y?si=6SHV-thZ2zXLCa4H" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>
    
      </div>
    </div>
  )
}

export default Vgallery
