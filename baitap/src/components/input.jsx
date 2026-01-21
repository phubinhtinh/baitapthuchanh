import style from './input.module.css';
function Input({placehoder}){
    return (
        <>
            <input className={style.inputItem} id="inputItem" type="text" placeholder={placehoder}/>
        </>
    )
}

export default Input;