class GymMember {
    constructor(memberID, firstName, lastName, age, membershipPlan, gender, schedule, services) {
        this.memberID = memberID;
        this.firstName = firstName;
        this.lastName = lastName;
        this.age = age;
        this.membershipPlan = membershipPlan;
        this.gender = gender;
        this.schedule = schedule;
        this.services = services;
    }

    getFullName() {
        return this.firstName + " " + this.lastName;
    }

    getServiceCount() {
        return this.services.length;
    }

    getMembershipFee() {
        if (this.membershipPlan === "Monthly") return 1000;
        if (this.membershipPlan === "Quarterly") return 2700;
        if (this.membershipPlan === "Annual") return 9600;
        return 0;
    }

    getAdditionalFees() {
        let total = 0;

        this.services.forEach(service => {
            if (service === "Personal Trainer") total += 500;
            if (service === "Locker Rental") total += 200;
            if (service === "Fitness Assessment") total += 300;
        });

        return total;
    }

    getTotalPayment() {
        return this.getMembershipFee() + this.getAdditionalFees();
    }

    getMemberDetails() {
        return [
            this.memberID,
            this.getFullName(),
            this.age,
            this.membershipPlan,
            this.gender,
            this.schedule,
            this.services.join(", ") || "None",
            this.getTotalPayment()
        ];
    }
}
