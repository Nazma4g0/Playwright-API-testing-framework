import { createLogger, format, transports } from "winston";

export class Logger {

    private static logger = createLogger({

        level: "info",

        format: format.combine(

            format.timestamp({

                format: "YYYY-MM-DD HH:mm:ss"

            }),

            format.printf(({ timestamp, level, message }) => {

                return `[${timestamp}] ${level.toUpperCase()} : ${message}`;

            })

        ),
        transports: [

            new transports.Console(),

            new transports.File({

                filename: "reports/api.log"

            })

        ]

    });
    static info(message: string): void {

        this.logger.info(message);

    }

    static error(message: string): void {

        this.logger.error(message);

    }

    static warn(message: string): void {

        this.logger.warn(message);

    }

    static debug(message: string): void {

        this.logger.debug(message);

    }

}