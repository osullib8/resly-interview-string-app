import fs from 'fs';
import path from 'path';
import log from './logger';
import { ProcessedString } from './app/api/types/ProcessedString';

// Service for handling string operations
export class svc {
  private static sortString = (str: string, regex: RegExp): string => {
    return str.replace(regex, '').split('').sort().join('')
  }
  
  // TODO: Implement this function
  // This function should:
  // 1. Remove all whitespaces (between characters and at the end)
  // 2. Sort characters alphabetically
  // 3. Keep lowercase and uppercase separate (lowercase first, then uppercase)
  // Example: "c B a" should return "acB"
  public static doTheStringThing(input: string): string {
    // CANDIDATE: Implement this function
    const lowerCaseCharacters = svc.sortString(input, /[^a-z]/g);
    const upperCaseCharacters = svc.sortString(input, /[^A-Z]/g);

    return lowerCaseCharacters + upperCaseCharacters;
  }

  // Save to database
  public static saveData(orig: string, res: string) {
    const dbPath = path.join(process.cwd(), 'database.txt');
    
    let data: ProcessedString[] = [];

    try {
      const fileContent = fs.readFileSync(dbPath, 'utf-8');

      data = JSON.parse(fileContent);
    } catch (e) {
      log.error('Error reading database or empty database');
    }

    data.push({
      timestamp: new Date().toISOString(),
      input: orig,
      output: res,
      id: Date.now()
    });

    fs.writeFileSync(dbPath, JSON.stringify(data));
  
    log.info('Data saved successfully');
  }

  // Get all records
  public static getAll(): ProcessedString[] {
    const dbPath = path.join(process.cwd(), 'database.txt');
    
    try {
      const fileContent = fs.readFileSync(dbPath, 'utf-8');
      const data = JSON.parse(fileContent);

      log.info('Retrieved ' + data.length + ' records');

      return data;
    } catch (e) {
      log.error('Error reading data:', e);
      return [];
    }
  }
}

