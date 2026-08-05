export class RandomData {

    static randomNumber(): number {

        return Math.floor(Math.random() * 1000000);

    }

    static randomEmail(): string {

        return `playwright${this.randomNumber()}@gmail.com`;

    }

    static randomUserName(): string {

        return `User${this.randomNumber()}`;

    }

    static randomCompany(): string {

        return `Company${this.randomNumber()}`;

    }

    static randomMobile(): string {

        return `98${Math.floor(10000000 + Math.random() * 89999999)}`;

    }

}