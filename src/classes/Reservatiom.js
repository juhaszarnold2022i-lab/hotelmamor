export default class Reservation{
    #reservationId;
    #guestName;
    #roomNumber;
    #timeOfArrival;
    #timeOfLeave;
    #numberOfGuests;

    constructor(reservationId, guestName, roomNumber, timeOfArrival, timeOfLeave, numberOfGuests) {
    this.setReservationId(reservationId);
	this.setGuestName(guestName);
	this.setRoomNumber(roomNumber);
	this.setTimeOfArrival(timeOfArrival);
	this.setTimeOfLeave(timeOfLeave);
	this.setNumberOfGuests(numberOfGuests);
	this.setReservationId = this.setReservationId.bind(this);
	this.setGuestName = this.setGuestName.bind(this);
	this.setRoomNumber = this.setRoomNumber.bind(this);
	this.setTimeOfArrival = this.setTimeOfArrival.bind(this);
	this.setTimeOfLeave = this.setTimeOfLeave.bind(this);
	this.setNumberOfGuests = this.setNumberOfGuests.bind(this);
	this.getReservationId = this.getReservationId.bind(this);
	this.getGuestName = this.getGuestName.bind(this);
	this.getRoomNumber = this.getRoomNumber.bind(this);
	this.getTimeOfArrival = this.getTimeOfArrival.bind(this);
	this.getTimeOfLeave = this.getTimeOfLeave.bind(this);
	this.getNumberOfGuests = this.getNumberOfGuests.bind(this);
}
    
    getReservationId() {
	return this.#reservationId;
}

setReservationId(reservationId) {
	this.#reservationId = reservationId;
}

getGuestName() {
	return this.#guestName;
}

setGuestName(guestName) {
	this.#guestName = guestName;
}

getRoomNumber() {
	return this.#roomNumber;
}

setRoomNumber(roomNumber) {
	this.#roomNumber = roomNumber;
}

getTimeOfArrival() {
	return this.#timeOfArrival;
}

setTimeOfArrival(timeOfArrival) {
	this.#timeOfArrival = timeOfArrival;
}

getTimeOfLeave() {
	return this.#timeOfLeave;
}

setTimeOfLeave(timeOfLeave) {
	this.#timeOfLeave = timeOfLeave;
}

getNumberOfGuests() {
	return this.#numberOfGuests;
}

setNumberOfGuests(numberOfGuests) {
	this.#numberOfGuests = numberOfGuests;
}


    
    
    

}