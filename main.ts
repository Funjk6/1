namespace MyRobot {

    /**
     * 控制电机转动
     * @param motor 选择电机通道，例如 M1
     * @param speed 速度 (-100 到 100)
     */
    //% blockId="motor_run" block="电机 %motor 以速度 %speed 转动"
    //% speed.min=-100 speed.max=100
    //% motor.enumdef=MotorChannel
    export function runMotor(motor: MotorChannel, speed: number): void {
        // 在这里写具体的硬件控制代码
        // 例如：pins.analogWritePin(AnalogPin.P8, Math.map(speed, -100, 100, 0, 1023))

        // 模拟代码，实际需根据你的原理图引脚定义修改
        if (speed >= 0) {
            pins.digitalWritePin(<number>motor, 1);
        } else {
            pins.digitalWritePin(<number>motor, 0);
        }
        pins.analogWritePin(<number>motor + 1, Math.abs(speed) * 10);
    }

    /**
     * 定义电机通道枚举
     */
    export enum MotorChannel {
        //% block="M1"
        M1 = 8,  // 对应原理图中的引脚 P8
        //% block="M2"
        M2 = 12, // 对应原理图中的引脚 P12
        //% block="M3"
        M3 = 1,
        //% block="M4"
        M4 = 2
    }

    /**
     * 设置板载 LED 颜色
     * @param index LED 索引 (0-1)
     * @param color 颜色值 (十六进制)
     */
    //% blockId="set_led_color" block="设置 WS2812 LED %index 为颜色 %color"
    //% color.colorPicker=true
    export function setLedColor(index: number, color: number): void {
        // 这里需要引入 neopixel 库或自己写底层驱动
        // 简单示例：
        let strip = neopixel.create(DigitalPin.P3, 2, NeoPixelMode.RGB);
        strip.setPixelColor(index, color);
        strip.show();
    }
}
