import { ZegoUIKitPrebuilt } from '@zegocloud/zego-uikit-prebuilt';
import React from 'react'
import { useParams } from 'react-router-dom';

function videoroom() {
     let {roomID} = useParams();
    const mymetting = async (element) => {
        const appId = 1855688665;
        const serverSecret = "ecfec982bf294d8527de0edc96f499a7";
        const kittoken = ZegoUIKitPrebuilt.generateKitTokenForTest(appId , serverSecret , roomID , Date.now().toString() , "jayesh")
         const zp = ZegoUIKitPrebuilt.create(kittoken);
         zp.joinRoom({
            container: element,
        sharedLinks: [
          {
            name: 'copy link',
            url:`http://localhost:5174/room/${roomID}`,
          },
        ],
        scenario: {
          mode: ZegoUIKitPrebuilt.OneONoneCall, 
        },

         });
    }
  return (
    <div>
        <div ref={mymetting}/>
    </div>
  )
}

export default videoroom