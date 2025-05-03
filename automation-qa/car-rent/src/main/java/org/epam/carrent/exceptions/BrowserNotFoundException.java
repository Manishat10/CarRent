package org.epam.carrent.exceptions;

public class BrowserNotFoundException extends RuntimeException {
    public BrowserNotFoundException() {
        super("Invalid Browser");
    }
}
