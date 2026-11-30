<script setup>

</script>

<template>

    <section class="booking-section">
        <div class="row g-4 align-items-center">
            <div class="col-lg-5">
                <div class="booking-intro">
                    <div class="booking-eyebrow">
                        FOGLALÁSKÉSZELÉS
                    </div>

                    <h1>
                        Érkezástól a távozásig,<br>
                        egyszerűen.
                    </h1>

                    <p class="booking-description">
                        A rendszer automatikusan ellenőrzi
                        dátumokat, a szoba kapacitását
                        és az esetleges ütközéseket.
                    </p>

                    <ul class="booking-benefits">
                        <li>
                            <i class="bi bi-check-circle-fill"></i>
                            Azonnali elérhetőség-ellenőrzés
                        </li>

                        <li>
                            <i class="bi bi-check-circle-fill"></i>
                            Biztonságos módosítás
                        </li>

                        <li>
                            <i class="bi bi-check-circle-fill"></i>
                            Egyértelmű visszajelzések
                        </li>
                    </ul>
                </div>
            </div>

            <div class="col-lg-7">
                <div class="booking-card">

                    <div class="booking-eyebrow">
                        GYORS ÜGYINTÉZÉS
                    </div>

                    <h2>Új foglalás</h2>

                    <p class="booking-subtitle">
                        Minden mező kitöltése kötelező.
                    </p>

                    <form class="booking-form">

                        <div class="mb-3">
                            <label for="guestName" class="form-label">
                                Vendég neve
                            </label>

                            <div class="input-group">
                                <span class="input-group-text">
                                    <i class="bi bi-person"></i>
                                </span>

                                <input type="text" id="guestName" class="form-control" placeholder="pl. Kiss Júlia"
                                    required>
                            </div>
                        </div>

                        <div class="row g-3 mb-3">
                            <div class="col-md-7">
                                <label for="room" class="form-label">
                                    Szoba
                                </label>

                                <select id="room" class="form-select" required>
                                    <option value="" selected disabled>
                                        Válasszon szobát
                                    </option>

                                    <option value="101">
                                        101. szoba
                                    </option>

                                    <option value="102">
                                        102. szoba
                                    </option>
                                </select>
                            </div>

                            <div class="col-md-5">
                                <label for="guests" class="form-label">
                                    Vendégek
                                </label>

                                <input type="number" id="guests" class="form-control" value="1" min="1" required>
                            </div>
                        </div>

                        <div class="row g-3 mb-3">
                            <div class="col-md-6">
                                <label for="arrival" class="form-label">
                                    Érkezés
                                </label>

                                <input type="date" id="arrival" class="form-control" required>
                            </div>

                            <div class="col-md-6">
                                <label for="departure" class="form-label">
                                    Távozás
                                </label>

                                <input type="date" id="departure" class="form-control" required>
                            </div>
                        </div>

                        <button type="submit" class="btn booking-submit">
                            <i class="bi bi-check2"></i>
                            Foglalás rögzítése
                        </button>

                    </form>
                </div>
            </div>

        </div>
    </section>

</template>

<style scoped>

.booking-section {
    padding: 34px 24px;
    background: #f6f4ed;
    border-radius: 18px;
}

/* Bal oldali tartalom */
.booking-intro {
    padding: 10px 8px;
}

.booking-eyebrow {
    margin-bottom: 10px;

    color: #c68b3c;
    font-size: 9px;
    font-weight: 700;
    letter-spacing: 1.4px;
    text-transform: uppercase;
}

.booking-intro h1 {
    margin-bottom: 12px;

    color: #172d29;
    font-family: Georgia, "Times New Roman", serif;
    font-size: clamp(25px, 3vw, 34px);
    font-weight: 600;
    line-height: 1.08;
}

.booking-description {
    max-width: 420px;
    margin-bottom: 20px;

    color: #78828a;
    font-size: 12px;
    line-height: 1.7;
}

.booking-benefits {
    display: flex;
    flex-direction: column;
    gap: 10px;

    padding: 0;
    margin: 0;

    list-style: none;
}

.booking-benefits li {
    display: flex;
    align-items: center;
    gap: 9px;

    color: #465b5a;
    font-size: 11px;
}

.booking-benefits i {
    color: #216354;
    font-size: 14px;
}

.booking-card {
    padding: 20px 22px;

    background: #ffffff;
    border: 1px solid #edf0ed;
    border-radius: 13px;

    box-shadow: 0 10px 35px rgba(31, 51, 44, 0.07);
}

.booking-card .booking-eyebrow {
    margin-bottom: 5px;
}

.booking-card h2 {
    margin-bottom: 3px;

    color: #172d29;
    font-family: Georgia, "Times New Roman", serif;
    font-size: 23px;
    font-weight: 500;
}

.booking-subtitle {
    margin-bottom: 18px;

    color: #899198;
    font-size: 11px;
}

.booking-form .form-label {
    display: block;
    margin-bottom: 5px;

    color: #425752;
    font-size: 10px;
    font-weight: 600;
}

.booking-form .form-control,
.booking-form .form-select,
.booking-form .input-group-text {
    min-height: 34px;

    border-color: #e1e8e4;
    border-radius: 5px;

    font-size: 11px;
    color: #425752;
    box-shadow: none;
}

.booking-form .form-control,
.booking-form .form-select {
    padding: 7px 9px;
}

.booking-form .input-group-text {
    background: #f8faf9;
    color: #74857f;
}

.booking-form .form-control:focus,
.booking-form .form-select:focus {
    border-color: #6ca995;
    box-shadow: 0 0 0 2px rgba(44, 125, 99, 0.08);
}

.booking-submit {
    width: 100%;
    min-height: 35px;

    background: #205f50;
    border: 1px solid #205f50;
    border-radius: 5px;

    color: #ffffff;
    font-size: 11px;
    font-weight: 600;

    transition: background 0.2s ease;
}

.booking-submit:hover {
    background: #174b3e;
    border-color: #174b3e;
    color: #ffffff;
}

@media (max-width: 991.98px) {
    .booking-section {
        padding: 25px 18px;
    }

    .booking-intro {
        padding: 5px 0;
    }

    .booking-intro h1 {
        font-size: 29px;
    }
}

@media (max-width: 575.98px) {
    .booking-section {
        padding: 20px 12px;
        border-radius: 12px;
    }

    .booking-card {
        padding: 18px 14px;
    }

    .booking-intro h1 {
        font-size: 26px;
    }
}
</style>