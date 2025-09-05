import { afterEach, beforeEach, expect, expectTypeOf, test } from 'vitest';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import '@testing-library/jest-dom';
import userEvent from '@testing-library/user-event';
import fs from 'fs';
import path from 'path';
import IletisimFormu from './IletisimFormu.jsx';

beforeEach(() => {
  render(<IletisimFormu />);
});

test('[1] It renders without errors', () => {
  render(<IletisimFormu />);
});

test('[2] Contact form header is rendering', () => {
  const formHeading = screen.getByText('İletişim Formu');
  expect(formHeading).toBeInTheDocument();
  expect(formHeading).toBeTruthy();
  expect(formHeading).toHaveTextContent('İletişim Formu');
});

test('[3] If you enter a username with less than 5 characters, an error message is displayed.', async () => {
  const userName = screen.getByLabelText('Ad*');
  await userEvent.type(userName, 'Emre');
  const errorMessages = await screen.findAllByTestId('error');
  expect(errorMessages).toHaveLength(1);
});

test('[4] When the user does not fill in the inputs, THREE error messages are rendered.', async () => {
  const submitButton = screen.getByRole('button', { name: /Gönder/i });
  userEvent.click(submitButton);
  const errorMessages = await screen.findAllByTestId('error');
  expect(errorMessages).toHaveLength(3);
});

test('[5] When the user enters a correct first and last name but not an email address, an error message is rendered.', async () => {
  const userName = screen.getByTestId('name-input');
  const userLastName = screen.getByTestId('lastName-input');
  await userEvent.type(userName, 'Erdinç');
  await userEvent.type(userLastName, 'ÖZGÜL');
  const userMail = screen.getByTestId('email-input');
  await userEvent.type(userMail, '@');
  const errorMessages = await screen.findAllByTestId('error');
  expect(errorMessages).toHaveLength(1);
});

test('[6] When an invalid email address is entered, the error message "Error: email must be a valid email address." is rendered.', async () => {
  const userMail = screen.getByTestId('email-input');
  await userEvent.type(userMail, '@');
  const errorMessages = await screen.findAllByTestId('error');
  expect(errorMessages[0]).toHaveTextContent(
    'Hata: email geçerli bir email adresi olmalıdır.'
  );
});

test('[7] If the request is sent without entering a surname, the message "Error: surname is required." is rendered.', async () => {
  const submitButton = screen.getByRole('button', { name: /Gönder/i });
  await userEvent.click(submitButton);
  const errorMessage = await screen.findByText('Hata: soyad gereklidir.');
  expect(errorMessage).toBeInTheDocument();
});

test('[8] Name, surname, email are being rendered. If the message section is not filled in, the error message is not rendered.', async () => {
  const userName = screen.getByTestId('name-input');
  const userLastName = screen.getByTestId('lastName-input');
  const userMail = screen.getByTestId('email-input');
  const submitButton = screen.getByRole('button', { name: /Gönder/i });

  await userEvent.type(userName, 'Erdinç');
  await userEvent.type(userLastName, 'ÖZGÜL');
  await userEvent.type(userMail, 'erdincozgul.tr@gmail.com');

  await userEvent.click(submitButton);

  const errorMessages = screen.queryAllByTestId('error');
  expect(errorMessages).toHaveLength(0);
});

test('[9] When the form is submitted, all entered values ​​are rendered.', async () => {
  const userName = screen.getByTestId('name-input');
  const userLastName = screen.getByTestId('lastName-input');
  const userMail = screen.getByTestId('email-input');
  const userMessage = screen.getByTestId('message-input');
  const submitButton = screen.getByRole('button', { name: /Gönder/i });

  await userEvent.type(userName, 'Erdinç');
  await userEvent.type(userLastName, 'ÖZGÜL');
  await userEvent.type(userMail, 'erdincozgul.tr@gmail.com');
  await userEvent.type(userMessage, 'Bu bir mesaj denemesidir');

  await userEvent.click(submitButton);

  const adElement = screen.getByTestId('firstnameDisplay');
  const soyadElement = screen.getByTestId('lastnameDisplay');
  const emailElement = screen.getByTestId('emailDisplay');
  const mesajElement = screen.getByTestId('messageDisplay');

  expect(adElement).toBeInTheDocument();
  expect(soyadElement).toBeInTheDocument();
  expect(emailElement).toBeInTheDocument();
  expect(mesajElement).toBeInTheDocument();
});

