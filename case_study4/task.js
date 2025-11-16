// task.js
export class Task {
    constructor(title, status = "Pending", priority = "Low") {
        this.id = Date.now() + Math.random(); // unique ID
        this.title = title;
        this.status = status;
        this.priority = priority;
        this.type = "generic";
    }
}

export class PersonalTask extends Task {
    constructor(title, status, priority, notes) {
        super(title, status, priority);
        this.type = "personal";
        this.notes = notes || "";
    }
}

export class WorkTask extends Task {
    constructor(title, status, priority, category) {
        super(title, status, priority);
        this.type = "work";
        this.category = category || "";
    }
}
