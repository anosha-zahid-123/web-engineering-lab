# Database Constraints – Lab 09

## Task 3: Testing Database Constraints

1. **Foreign Key Constraint:** Booking for slot 999 was rejected because slot 999 does not exist in the slots table.

2. **Valid Booking:** Ali successfully booked the Friday slot.

3. **Unique Constraint (`one_booking_per_student`):** Ali's second booking for the same Friday slot was rejected because duplicate bookings are not allowed.

4. **Check Constraint (`capacity_positive`):** A slot with capacity 0 was rejected because capacity must be greater than zero.

## Conclusion

The database constraints successfully prevent invalid bookings, duplicate bookings, and slots with invalid capacity.

## Task 4: Transactions and Booking

1. **Seat Check:** Monday has a capacity of 2 seats. Sara and Omar successfully booked the seats.

2. **Full Slot:** Zain's booking was refused because Monday was already full.

3. **All or Nothing Transaction:** Hina and Zara's bookings were attempted for Wednesday. Bilal's booking failed because slot 999 does not exist.

4. **Rollback:** Since Bilal's booking failed, the entire transaction was rolled back. Hina and Zara's bookings were also cancelled.

5. **Final Result:** Wednesday bookings saved: 0.

## Conclusion

Transactions ensure that either all operations succeed or none of them are saved.

## Task 4: Transactions and Booking

1. **Seat Check:** Monday has a capacity of 2 seats. Sara and Omar successfully booked the seats. Zain's booking was rejected because Monday was full.

2. **Transaction Rollback:** Hina and Zara's bookings were attempted for Wednesday. Bilal's booking used an invalid slot ID (999), causing the transaction to fail.

3. **All-or-Nothing:** Because the transaction failed, Hina and Zara's bookings were also rolled back. No Wednesday bookings were saved.

## Conclusion

Transactions ensure that either all operations succeed or none of them are saved.

## Task 5: Indexes and EXPLAIN ANALYZE

1. **Before Index:** The query used a Sequential Scan (Seq Scan) and checked all 20,000 rows. Rows Removed by Filter: 19999.

2. **After Index:** After adding `feedback_name_idx` on `feedback.name`, the query used an Index Scan.

3. **Execution Time After Index:** 1.568 ms.

## Conclusion

The index improves data searching by allowing PostgreSQL to find records using an index instead of scanning the entire table.
