import * as fs from 'fs';
import * as path from 'path';
import { parse } from 'csv-parse/sync';

export class ConfigReader {
    private config: Map<string, string> = new Map();

    constructor() {
        this.loadConfig();
    }

    private loadConfig(): void {
        const configPath = path.join(__dirname, '../config/config.csv');
        const fileContent = fs.readFileSync(configPath, 'utf8');
        
        const records = parse(fileContent, {
            columns: true,
            skip_empty_lines: true
        });

        records.forEach((record: any) => {
            this.config.set(record.key, record.value);
        });
    }

    getValue(key: string): string {
        const value = this.config.get(key);
        if (!value) {
            throw new Error(`Config key '${key}' not found`);
        }
        return value;
    }

    getBaseUrl(): string {
        return this.getValue('baseUrl');
    }

    getTimeout(): number {
        return parseInt(this.getValue('timeout'));
    }

    isHeadless(): boolean {
        return this.getValue('headless').toLowerCase() === 'true';
    }

    getSlowMo(): number {
        return parseInt(this.getValue('slowMo'));
    }

    getViewport(): { width: number, height: number } {
        return {
            width: parseInt(this.getValue('viewportWidth')),
            height: parseInt(this.getValue('viewportHeight'))
        };
    }
}