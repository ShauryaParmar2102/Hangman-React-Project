// Automatically adapts the drawing colour to the selected theme.
const DRAWING_COLOR = "var(--drawing-color)"

// Hangman's head.
const HEAD = (
    <div style={{
        boxSizing: "content-box",
        width: "50px",
        height: "50px",
        borderRadius: "100%",
        border: `10px solid ${DRAWING_COLOR}`,
        position: "absolute",
        top: "50px",
        right: "-30px",
    }}/>
)

// Hangman's body.
const BODY = (
    <div style={{
        width: "10px",
        height: "100px",
        background: DRAWING_COLOR,
        position: "absolute",
        top: "120px",
        right: "0",
    }}/>
)

// Hangman's right arm.
const RIGHT_ARM = (
    <div style={{
        width: "100px",
        height: "10px",
        background: DRAWING_COLOR,
        position: "absolute",
        top: "150px",
        right: "-100px",
        rotate: "-30deg",
        transformOrigin: "left bottom"
    }}/>
)

// Hangman's left arm.
const LEFT_ARM = (
    <div style={{
        width: "100px",
        height: "10px",
        background: DRAWING_COLOR,
        position: "absolute",
        top: "150px",
        right: "10px",
        rotate: "30deg",
        transformOrigin: "right bottom"
    }}/>
)

// Hangman's right leg.
const RIGHT_LEG = (
    <div style={{
        width: "100px",
        height: "10px",
        background: DRAWING_COLOR,
        position: "absolute",
        top: "210px",
        right: "-90px",
        rotate: "60deg",
        transformOrigin: "left bottom"
    }}/>
)

// Hangman's left leg.
const LEFT_LEG = (
    <div style={{
        width: "100px",
        height: "10px",
        background: DRAWING_COLOR,
        position: "absolute",
        top: "210px",
        right: "0",
        rotate: "-60deg",
        transformOrigin: "right bottom"
    }}/>
)

// Stores the body parts in the order they appear.
const BODY_PARTS = [
    HEAD,
    BODY,
    RIGHT_ARM,
    LEFT_ARM,
    RIGHT_LEG,
    LEFT_LEG
]

// Defines the properties required by the drawing component.
type HangmanDrawingProps = {
    numberOfGuesses: number
}

/**
 * Displays the Hangman drawing and gallows.
 *
 * Each incorrect guess reveals another body part.
 */
export function HangmanDrawing({
    numberOfGuesses
}: HangmanDrawingProps) {
    return (
        <div style={{ position: "relative" }}>

            {/* Displays body parts based on incorrect guesses. */}
            {BODY_PARTS.slice(0, numberOfGuesses)}

            {/* Vertical hanging section. */}
            <div style={{
                height: "50px",
                width: "10px",
                background: DRAWING_COLOR,
                position: "absolute",
                top: 0,
                right: 0,
            }}/>

            {/* Top horizontal beam. */}
            <div style={{
                height: "10px",
                width: "200px",
                background: DRAWING_COLOR,
                marginLeft: "120px"
            }}/>

            {/* Main vertical support. */}
            <div style={{
                height: "400px",
                width: "10px",
                background: DRAWING_COLOR,
                marginLeft: "120px"
            }}/>

            {/* Bottom support base. */}
            <div style={{
                height: "10px",
                width: "250px",
                background: DRAWING_COLOR
            }}/>

        </div>
    )
}