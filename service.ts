import fs from 'fs';
import path from 'path';
import log from './logger';

// Service for handling string operations
export class svc {
  
  // TODO: Implement this function
  // This function should:
  // 1. Remove all whitespaces (between characters and at the end)
  // 2. Sort characters alphabetically
  // 3. Keep lowercase and uppercase separate (lowercase first, then uppercase)
  // Example: "c B a" should return "acB"
  public static doTheStringThing(input: string): string {
    // CANDIDATE: Implement this function
    return '';
  }

  // Save to database
  public static savedata(orig: string, res: string) {
    console.log('Saving to database...');
    var dbPath = path.join(process.cwd(), 'database.txt');
    
    const data = [];
    try {
      var fileContent = fs.readFileSync(dbPath, 'utf-8');
      console.log('Read file');
      data = JSON.parse(fileContent);
    } catch (e) {
      log.info('Error reading database or empty database');
    }

    var newEntry = {
      timestamp: new Date().toISOString(),
      input: orig,
      output: res,
      id: Date.now()
    };

    console.log('Adding new entry', newEntry);
    data.push(newEntry);

    fs.writeFileSync(dbPath, JSON.stringify(data));
    log.info('Data saved successfully');
  }

  // Get all records
  public static getall() {
    console.log('Getting all records');
    var dbPath = path.join(process.cwd(), 'database.txt');
    
    try {
      var fileContent = fs.readFileSync(dbPath, 'utf-8');
      var data = JSON.parse(fileContent);
      log.info('Retrieved ' + data.length + ' records');
      return data;
    } catch (e) {
      console.log('Error or no data');
      return [];
    }
  }
}

