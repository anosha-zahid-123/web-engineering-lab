# Lab 10: Authentication Notes

## Task 5: Session or JWT?

| Question                                  | Session                      | JWT                                                                               |
| ----------------------------------------- | ---------------------------- | --------------------------------------------------------------------------------- |
| Where are the user details kept?          | In the database              | Inside the signed token                                                           |
| Is the database checked on every request? | Yes                          | Not necessarily                                                                   |
| Can the server log a user out at once?    | Yes, by deleting the session | Not easily, unless a revocation list is used                                      |
| What can someone read from the ticket?    | Only a random session ID     | The payload is readable, but cannot be changed without invalidating the signature |

## Task 6: Sign in with Google and Passkeys

**(a) Does our app see your Google password?**

No, our app does not see the Google password because the user enters it only on Google's website.

**(b) What is the ID token for?**

The ID token tells our app who the user is and contains identity information provided by Google.

**(c) What does state protect against?**

The state parameter protects against Cross-Site Request Forgery (CSRF) attacks during login.

**(d) Why is a passkey hard to steal with a fake website?**

A passkey is linked to the real website, so a fake website cannot use its private key.
