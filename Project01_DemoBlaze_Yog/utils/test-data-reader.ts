import * as fs from 'fs';
import * as path from 'path';

export interface TestData {
    users: {
        validUser: { username: string; password: string };
        existingUser: { username: string; password: string };
    };
    contact: {
        contactEmail: string;
        contactName: string;
        message: string;
    };
    order: {
        name: string;
        country: string;
        city: string;
        creditCard: string;
        month: string;
        year: string;
    };
    products: {
        laptopCategory: string;
        monitorCategory: string;
        requiredProduct: string;
        expectedProduct: string;
    };
    messages: {
        signUpSuccess: string;
        loginSuccess: string;
        contactSuccess: string;
        productAdded: string;
        purchaseSuccess: string;
    };
}

export class TestDataReader {
    private testData!: TestData; 

    constructor() {
        this.loadTestData();
    }

    private loadTestData(): void {
        const testDataPath = path.join(__dirname, '../data/test-data.json');
        const fileContent = fs.readFileSync(testDataPath, 'utf8');
        
        const timestamp = Date.now();
        const processedContent = fileContent.replace(/\$\{TIMESTAMP\}/g, timestamp.toString());
        
        this.testData = JSON.parse(processedContent);
    }

    getTestData(): TestData {
        return this.testData;
    }

    getUserData(userType: keyof TestData['users']): { username: string; password: string } {
        return this.testData.users[userType];
    }

    getContactData(): TestData['contact'] {
        return this.testData.contact;
    }

    getOrderData(): TestData['order'] {
        return this.testData.order;
    }

    getProductData(): TestData['products'] {
        return this.testData.products;
    }

    getMessageData(): TestData['messages'] {
        return this.testData.messages;
    }

    getMessage(messageKey: keyof TestData['messages']): string {
        return this.testData.messages[messageKey];
    }
}