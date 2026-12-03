import fs from 'fs';
import path from 'path';

export type LogLevel = 'INFO' | 'DEBUG' | 'WARN' | 'ERROR';

const LOG_LEVELS: LogLevel[] = ['DEBUG', 'INFO', 'WARN', 'ERROR'];

/**
 * Writes timestamped log lines to the console and to logs/automation.log.
 * One shared instance is used by page objects and fixtures so logging is not duplicated.
 */
export class Logger {
    private readonly logFilePath: string;

    constructor(logFileName = 'automation.log') {
        const logDirectory = path.resolve(__dirname, '..', 'logs');
        fs.mkdirSync(logDirectory, { recursive: true });
        this.logFilePath = path.join(logDirectory, logFileName);
    }

    info(message: string): void {
        this.write('INFO', message);
    }

    debug(message: string): void {
        this.write('DEBUG', message);
    }

    warn(message: string): void {
        this.write('WARN', message);
    }

    error(message: string): void {
        this.write('ERROR', message);
    }

    private write(level: LogLevel, message: string): void {
        const configuredLevel = (process.env.LOG_LEVEL ?? 'INFO').toUpperCase() as LogLevel;
        const minimum = LOG_LEVELS.includes(configuredLevel) ? configuredLevel : 'INFO';
        if (LOG_LEVELS.indexOf(level) < LOG_LEVELS.indexOf(minimum)) {
            return;
        }

        const entry = `[${new Date().toISOString()}] [${level}] ${message}`;
        console.log(entry);
        fs.appendFileSync(this.logFilePath, `${entry}\n`, 'utf8');
    }
}

export const logger = new Logger();
