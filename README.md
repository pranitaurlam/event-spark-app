# Event Spark

Event Ticketing Platform PRD (Lovable Frontend Version)

Design Requirements

Create a modern, premium, responsive Event Ticketing Platform inspired by Eventbrite, BookMyShow, Airbnb, and Apple.

Theme

 Modern glassmorphism

 Rounded cards (16–20px radius)

 Soft shadows

 Smooth animations

 Dark/Light mode

 Beautiful gradients

 Premium typography (Inter/Poppins)

 Fully responsive (Mobile, Tablet, Desktop)

 Accessibility compliant

Primary Colors

 Primary: #6C63FF

 Secondary: #FF6B6B

 Accent: #00C896

 Background: #F8FAFC

 Text: #1E293B

User Flow

Visitor

↓

Login/Register

↓

Home Page

↓

Search Event

↓

Event Details

↓

Select Tickets

↓

Checkout

↓

Payment Success

↓

QR Ticket

↓

Review Event

Pages to Generate

1. Landing Page

Sections

 Sticky Navbar

 Hero Banner

 Search Bar

 Popular Categories

 Trending Events

 Upcoming Events

 Nearby Events

 Featured Organizers

 Testimonials

 Newsletter

 Footer

Buttons

 Explore Events

 Become Publisher

 Login

 Register

Animations

 Hero image floating

 Card hover animation

 Smooth scrolling

 Fade-in sections

2. Login Page

Fields

 Email

 Password

Buttons

 Login

 Continue with Google

 Forgot Password

 Register

Validation

 Empty fields

 Invalid email

3. Register Page

Fields

 Name

 Email

 Phone

 Password

 Confirm Password

Checkbox

Accept Terms

Buttons

 Register

 Login Instead

4. Home Dashboard

Sections

 Search

 Categories

 Recommended Events

 Trending

 Nearby

 Recently Viewed

 Upcoming Bookings

Cards

Each event card shows

 Banner

 Event Name

 Date

 Time

 Venue

 City

 Price

 Rating

 Wishlist Icon

 Book Now Button

5. Event Details

Hero Banner

Gallery

Organizer Card

Location Map

Available Tickets

Schedule Timeline

About Event

Reviews

FAQs

Related Events

Sticky Booking Card

Book Ticket Button

6. Booking Page

Stepper

 Select Ticket

 User Details

 Payment

 Confirmation

Features

 Quantity selector

 Coupon Code

 Price Summary

 GST

 Total

7. Payment Success

Large Success Animation

Booking ID

QR Ticket

Download Ticket

Share Ticket

Go Home

8. My Tickets

Tabs

Upcoming

Completed

Cancelled

Each card

QR Code

Download

Share

View Details

9. Wishlist

Saved Events

Remove

Book Now

10. User Profile

Sections

Personal Information

Interests

Favorite Categories

Preferred Cities

Notification Settings

Security

Buttons

Edit Profile

Save

Publisher Dashboard

Sidebar

Dashboard

Events

Bookings

Attendees

Revenue

Analytics

Settings

Logout

Dashboard Widgets

 Revenue Card

 Total Events

 Tickets Sold

 Upcoming Events

 Recent Bookings

 Revenue Graph

 Booking Graph

Publish Event

Large Form

Basic Information

Banner Upload

Gallery Upload

Category

Venue

Google Maps

Ticket Types

Pricing

Capacity

Schedule

FAQs

Terms

Publish Button

Save Draft

Preview

Manage Events

Table View

Search

Filters

Actions

Edit

Delete

Duplicate

Pause Booking

Reschedule

Bookings

Table

Booking ID

Customer

Ticket Type

Payment Status

Check-in Status

Export CSV

Attendees

Search

Filter

QR Check-in Status

Download CSV

Admin Dashboard

Sidebar

Dashboard

Users

Publishers

Events

Payments

Reports

Settings

Dashboard

Statistics Cards

Revenue Chart

Bookings Chart

Recent Events

Pending Publisher Approvals

Recent Transactions

User Management

Search

Filters

Suspend

Delete

View Profile

Publisher Management

Approve

Reject

Suspend

View Events

Event Management

Approve Event

Reject Event

Feature Event

Hide Event

Delete Event

Payments

Transaction Table

Refund Requests

Payment Analytics

Revenue Chart

Components

Generate reusable components for:

 Navbar

 Sidebar

 Footer

 Event Card

 Organizer Card

 Ticket Card

 QR Card

 Review Card

 User Avatar

 Search Bar

 Category Chip

 Filter Drawer

 Pagination

 Toast Notifications

 Loading Skeletons

 Empty States

 Modal

 Confirmation Dialog

 Calendar Picker

 Time Picker

Animations

Use Framer Motion for:

 Page transitions

 Card hover

 Button hover

 Modal animations

 Sidebar animations

 Loading shimmer

 Success animation

 Ticket flip animation

Icons

Use Lucide React icons.

Responsive Design

Generate layouts for:

 Mobile (<640px)

 Tablet (640–1024px)

 Desktop (>1024px)

Technical Requirements

 React + TypeScript

 Vite

 Tailwind CSS

 Shadcn/UI

 React Router

 React Hook Form

 Zod validation

 Framer Motion

 TanStack Query (mock data)

 Recharts for analytics

 Dummy JSON data for all pages

 Clean folder structure with reusable components

 Dark/Light mode support


only create a frontend code and do not generate any backend code

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/925c2ab3-7f33-419f-b753-4d3e65ec59a8).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
