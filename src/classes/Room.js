export default class Room {
	#roomNumber;
	#roomType;
	#roomCapacity;
	#roomFeePerPerson;
	#available;
	
	constructor(roomNumber, roomType, roomCapacity, roomFeePerPerson, available) {
		this.setRoomNumber(roomNumber);
		this.setRoomType(roomType);
		this.setRoomCapacity(roomCapacity);
		this.setRoomFeePerPerson(roomFeePerPerson);
		this.setAvailable(available);
		this.setRoomNumber = this.setRoomNumber.bind(this);
		this.setRoomType = this.setRoomType.bind(this);
		this.setRoomCapacity = this.setRoomCapacity.bind(this);
		this.setRoomFeePerPerson = this.setRoomFeePerPerson.bind(this);
		this.setAvailable = this.setAvailable.bind(this);
		this.getRoomNumber = this.getRoomNumber.bind(this);
		this.getRoomType = this.getRoomType.bind(this);
		this.getRoomCapacity = this.getRoomCapacity.bind(this);
		this.getRoomFeePerPerson = this.getRoomFeePerPerson.bind(this);
		this.getAvailable = this.getAvailable.bind(this);
	}

	getRoomNumber() {
		return this.#roomNumber;
	}

	setRoomNumber(roomNumber) {
		this.#roomNumber = roomNumber;
	}

	getRoomType() {
		return this.#roomType;
	}

	setRoomType(roomType) {
		this.#roomType = roomType;
	}

	getRoomCapacity() {
		return this.#roomCapacity;
	}

	setRoomCapacity(roomCapacity) {
		this.#roomCapacity = roomCapacity;
	}

	getRoomFeePerPerson() {
		return this.#roomFeePerPerson;
	}

	setRoomFeePerPerson(roomFeePerPerson) {
		this.#roomFeePerPerson = roomFeePerPerson;
	}

	getAvailable() {
		return this.#available;
	}

	setAvailable(available) {
		this.#available = available;
	}





}