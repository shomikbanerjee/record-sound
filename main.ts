let Light_Detecting_LDR = 0
input.onButtonPressed(Button.A, function () {
    record.startRecording(record.BlockingState.Blocking)
})
input.onButtonPressed(Button.B, function () {
    record.playAudio(record.BlockingState.Blocking)
})
basic.forever(function () {
    Light_Detecting_LDR = pins.analogReadPin(AnalogReadWritePin.P1)
    basic.showLeds(`
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        . . . . .
        `)
    if (Light_Detecting_LDR >= 150) {
        record.playAudio(record.BlockingState.Blocking)
        basic.pause(5000)
    }
})
