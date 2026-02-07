import BackDrop from "../BackDrop/BackDrop.tsx";

interface Props extends React.PropsWithChildren {
    show: boolean,
    title: string,
    onClose: () => void;
}

const Modal: React.FC<Props> = ({show, title,onClose, children}) => {
    return (
        <>
            <BackDrop show={show}/>
            <div className='modal show' style={{display: show ? 'block' : 'none'}}>
                <div className='modal-dialog'>
                    <div className='modal-content'>
                        <div className='modal-header d-flex justify-content-between'>
                            <h1 className='modal-title fs-5 text-center'>{title}</h1>
                            <button type='button' className='btn' onClick={onClose}>X</button>
                        </div>
                        {children}
                    </div>
                </div>
            </div>
        </>
    );
};

export default Modal;