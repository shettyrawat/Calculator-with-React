import styles from './Button.module.css';

function Button({prop2}) {
    const buttonNames = ['C', '1', '2', '+', '3', '4', '-', '5', '6', '*', '7', '8', '/', '=', '9', '0', '.'];

    return (
        <div className={styles.buttonContainer}>
            {buttonNames.map((ButtonName) => (
                <button  className={styles.button}
                onClick={prop2} >
                    {ButtonName}
                </button>
            ))}
        </div>
    );
}

export default Button;
