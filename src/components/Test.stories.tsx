import type { Meta, StoryObj } from "@storybook/react";
import Test from "./Test";

const meta = {
  title: "Components/Test",
  component: Test,
  parameters: {
    layout: "centered",
  },
  tags: ["autodocs"],
  argTypes: {
    title1: {
      control: { type: "text" },
      description: "First title text displayed in large, bold font",
    },
    title2: {
      control: { type: "text" },
      description: "Second title text displayed in large, bold font",
    },
    buttonText: {
      control: { type: "text" },
      description: "Text displayed on the call-to-action button",
    },
    onButtonClick: {
      description: "Click handler for the button",
    },
  },
} satisfies Meta<typeof Test>;

export default meta;
type Story = StoryObj<typeof meta>;

/**
 * Default Test component with placeholder titles and explore button.
 * Shows the component with default values as used in the codebase.
 */
export const Default: Story = {
  args: {
    title1: "edit text",
    title2: "edit text",
    buttonText: "Explore Stays",
  },
};

/**
 * Configured as a travel booking hero section.
 * Example of how the component might be used in a travel booking context.
 */
export const TravelHero: Story = {
  args: {
    title1: "Find your next",
    title2: "adventure",
    buttonText: "Explore Stays",
  },
};

/**
 * Component with customized titles and button text.
 * Demonstrates the component's flexibility with different content.
 */
export const CustomContent: Story = {
  args: {
    title1: "Welcome to our",
    title2: "platform",
    buttonText: "Get Started",
  },
};

/**
 * Component with click handler to demonstrate button interaction.
 * Shows the component with an interactive button click handler.
 */
export const Interactive: Story = {
  args: {
    title1: "Click the button",
    title2: "to see action",
    buttonText: "Click Me",
    onButtonClick: () => alert("Button clicked!"),
  },
};
