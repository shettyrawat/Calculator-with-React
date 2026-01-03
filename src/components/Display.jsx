import styles from './Display.module.css'
function Display({prop1}) {
    return <input className={styles.display}
    type='text'
    value = {prop1} 
    readOnly

    ></input>
}
export default Display;