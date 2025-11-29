import { useLayoutEffect, useState } from 'react';
import PureModal from 'react-pure-modal';
import { StyledPostFuncModal } from '../theme';
import { TextCom } from "./TextCom";

const PostFuncModal = ({ modal, from, data, setModal }) => {
  
  return (
    <StyledPostFuncModal>

      <PureModal
        replace={true}
        isOpen={modal}
        scrollable={true}
        onClose={() => {
          setModal({ show: false });
          return true;
        }}
      >
        <div className="modalForm">
          <TextCom size={23}>People who {from} on your post</TextCom>
          <hr />
          <div className="scrollable">
            {
              data && data.map((item, id) => {
                console.log('viewed', item)
                return (
                <div className='d-flex justify-content-start align-items-center gap-2 mb-3' key={id}>
                  <img src={item.img} alt="" width={50} height={50} style={{borderRadius:'50%', objectFit:"cover"}}/>
                  <TextCom>{item.name}</TextCom>
                </div>
              )})
            }
          </div>
        </div>
      </PureModal>
    </StyledPostFuncModal>
  )
}

export { PostFuncModal }