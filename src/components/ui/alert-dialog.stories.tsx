import type { Meta, StoryObj } from "@storybook/react";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "./alert-dialog";
import { Button } from "./button";

const meta = {
  title: "UI/AlertDialog",
  component: AlertDialog,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
} satisfies Meta<typeof AlertDialog>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * A destructive action confirmation dialog, typically used for irreversible operations
 * like deleting a property listing or canceling a reservation.
 */
export const DestructiveAction: Story = {
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="destructive">Delete Property Listing</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Are you absolutely sure?</AlertDialogTitle>
          <AlertDialogDescription>
            This action cannot be undone. This will permanently delete your
            property listing and remove all associated data from our servers.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Cancel</AlertDialogCancel>
          <AlertDialogAction className="bg-destructive text-destructive-foreground hover:bg-destructive/90">
            Delete
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
};

/**
 * A standard confirmation dialog for important actions that require user acknowledgment.
 * Used for operations like saving changes or confirming bookings.
 */
export const StandardConfirmation: Story = {
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button>Save Changes</Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Save your changes?</AlertDialogTitle>
          <AlertDialogDescription>
            You have unsaved changes to your property listing. Would you like
            to save these changes before leaving?
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel>Don't Save</AlertDialogCancel>
          <AlertDialogAction>Save Changes</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
};

/**
 * Demonstrates the alert dialog with lengthy content to show how it handles
 * scrolling and maintains proper layout with extended text.
 */
export const LongContent: Story = {
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button variant="outline">View Terms & Conditions</Button>
      </AlertDialogTrigger>
      <AlertDialogContent className="max-h-[80vh] overflow-y-auto">
        <AlertDialogHeader>
          <AlertDialogTitle>Terms and Conditions</AlertDialogTitle>
          <AlertDialogDescription>
            Please read and accept the following terms and conditions before
            proceeding with your booking.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="py-4 text-sm text-muted-foreground space-y-4">
          <p>
            <strong>1. Booking Policy:</strong> All bookings are subject to
            availability and confirmation by the property host. Once confirmed,
            you will receive a booking confirmation email with all relevant
            details.
          </p>
          <p>
            <strong>2. Cancellation Policy:</strong> Cancellation policies vary
            by property. Please review the specific cancellation policy for your
            selected property before booking. Standard cancellation windows range
            from 24 hours to 14 days before check-in.
          </p>
          <p>
            <strong>3. Payment Terms:</strong> Full payment is required at the
            time of booking unless otherwise specified. We accept all major
            credit cards and payment methods available in your region.
          </p>
          <p>
            <strong>4. House Rules:</strong> Guests must comply with all house
            rules set by the property host. Failure to do so may result in
            immediate termination of your stay without refund.
          </p>
          <p>
            <strong>5. Liability:</strong> The platform acts as an intermediary
            between guests and hosts. We are not responsible for any disputes,
            damages, or issues arising during your stay.
          </p>
          <p>
            <strong>6. Privacy:</strong> Your personal information will be
            handled in accordance with our Privacy Policy. We do not share your
            data with third parties without your explicit consent.
          </p>
        </div>
        <AlertDialogFooter>
          <AlertDialogCancel>Decline</AlertDialogCancel>
          <AlertDialogAction>Accept Terms</AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
};

/**
 * A custom-styled alert dialog matching the Airbnb property listing theme
 * with editorial fonts, warm colors, and refined styling.
 */
export const CustomStyled: Story = {
  render: () => (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button
          className="bg-[#FF385C] hover:bg-[#FF385C]/90 text-white"
          style={{ fontFamily: "'Manrope', sans-serif" }}
        >
          Add to Wishlist
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent className="bg-[#FAFAF9] border-none shadow-[0_6px_20px_rgba(0,0,0,0.12)]">
        <AlertDialogHeader>
          <AlertDialogTitle
            className="text-2xl text-[#222222]"
            style={{ fontFamily: "'Crimson Pro', serif" }}
          >
            Save to Your Wishlist
          </AlertDialogTitle>
          <AlertDialogDescription
            className="text-base text-[#717171]"
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            Create a new wishlist or add this stunning property to an existing
            collection. Organize your dream destinations and share them with
            friends.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel
            className="border-[#717171] text-[#222222] hover:bg-[#F7F6F4]"
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            Cancel
          </AlertDialogCancel>
          <AlertDialogAction
            className="bg-[#FF385C] hover:bg-[#FF385C]/90 text-white"
            style={{ fontFamily: "'Manrope', sans-serif" }}
          >
            Create Wishlist
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  ),
};
