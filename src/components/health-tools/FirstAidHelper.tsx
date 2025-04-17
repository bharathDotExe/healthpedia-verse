
import React, { useState } from 'react';
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ScrollArea } from "@/components/ui/scroll-area";
import { Bandage, Search } from "lucide-react";
import { Input } from "@/components/ui/input";

// Define all first aid guides
const firstAidGuides = {
  burns: {
    title: "Burns & Scalds",
    steps: [
      "Cool the burn under cool (not cold) running water for at least 10 minutes",
      "Remove any jewelry or tight items near the burned area",
      "Don't apply ice directly to the burn",
      "Cover with a sterile, non-adhesive bandage or clean cloth",
      "Do not apply butter, oil, or ointments to the burn",
      "Take an over-the-counter pain reliever if needed",
      "Seek medical attention for serious or large burns, chemical burns, or burns on the face"
    ],
    image: "/placeholder.svg"
  },
  cuts: {
    title: "Cuts & Wounds",
    steps: [
      "Clean your hands thoroughly with soap and water",
      "Apply direct pressure to the wound with a clean cloth to stop bleeding",
      "Clean the wound by rinsing with cool water (no soap on the wound)",
      "Apply an antibiotic ointment if available",
      "Cover with a sterile bandage",
      "Change the dressing daily and watch for signs of infection",
      "Seek medical attention for deep wounds, heavy bleeding, or signs of infection"
    ],
    image: "/placeholder.svg"
  },
  choking: {
    title: "Choking",
    steps: [
      "Ask the person if they're choking; if they can't speak, cough, or breathe, proceed",
      "Stand behind the person and slightly to one side",
      "Perform abdominal thrusts (Heimlich maneuver): Wrap your arms around their waist, make a fist with one hand, place it above the navel, grasp with other hand, and pull inward and upward sharply",
      "Repeat until the object is expelled or emergency services arrive",
      "For pregnant women or obese individuals, perform chest thrusts instead",
      "If the person becomes unconscious, lower them to the ground and start CPR",
      "Call emergency services (911) immediately"
    ],
    image: "/placeholder.svg"
  },
  fractures: {
    title: "Fractures & Sprains",
    steps: [
      "Keep the injured area immobile and supported",
      "Apply an ice pack wrapped in a towel for 15-20 minutes to reduce swelling",
      "Elevate the injured area if possible",
      "For suspected fractures, immobilize the joint above and below the injury",
      "Don't attempt to realign a broken bone",
      "For sprains, follow the RICE protocol: Rest, Ice, Compression, Elevation",
      "Seek medical attention, especially for suspected fractures or severe sprains"
    ],
    image: "/placeholder.svg"
  },
  bleeding: {
    title: "Bleeding (Minor & Severe)",
    steps: [
      "For minor bleeding: Clean with soap and water, apply gentle pressure with clean cloth, elevate if possible, apply bandage",
      "For severe bleeding: Apply firm, direct pressure with a clean cloth or bandage, don't remove the cloth if it becomes soaked (add more on top)",
      "If possible, elevate the wound above the level of the heart",
      "Don't apply a tourniquet unless specifically trained to do so",
      "For embedded objects, don't remove them; stabilize with bandages and seek emergency care",
      "Call emergency services (911) for severe bleeding"
    ],
    image: "/placeholder.svg"
  },
  electricShock: {
    title: "Electric Shock",
    steps: [
      "Don't touch the person if they're still in contact with the electrical source",
      "Turn off the source of electricity if possible",
      "If you can't turn off the source, use a non-conductive object (like a wooden broom) to separate the person from the source",
      "Check for breathing and pulse; start CPR if necessary",
      "Look for entry and exit wounds and treat as burns",
      "Call emergency services (911) immediately"
    ],
    image: "/placeholder.svg"
  },
  unconscious: {
    title: "Unconsciousness or Fainting",
    steps: [
      "Check for responsiveness by tapping shoulders and asking loudly if they're okay",
      "Make sure the area is safe for both you and the person",
      "Check for breathing and pulse",
      "If breathing, place in recovery position: turn them on their side, with upper leg bent at the knee",
      "If not breathing normally, begin CPR",
      "Loosen tight clothing and ensure an open airway",
      "Call emergency services (911)"
    ],
    image: "/placeholder.svg"
  },
  headInjuries: {
    title: "Head Injuries",
    steps: [
      "Keep the person still and assess their responsiveness",
      "If there's bleeding, apply gentle pressure with a clean cloth",
      "Don't remove any object that's embedded in the wound",
      "If the person is vomiting, carefully turn their head to the side to prevent choking",
      "Watch for changes in alertness, pupil size, or unusual behavior",
      "Don't move the person if you suspect a spinal injury",
      "Seek immediate medical attention for any significant head injury"
    ],
    image: "/placeholder.svg"
  },
  bites: {
    title: "Bites & Stings",
    steps: [
      "Move to a safe area to avoid more bites or stings",
      "For insect stings: Remove the stinger by scraping it off, clean the area, apply cold pack",
      "For snake bites: Keep the bitten area below heart level, clean gently, immobilize the area, note the snake's appearance if safe",
      "For animal bites: Clean with soap and water, apply antibiotic ointment, cover with clean bandage",
      "For severe reactions (difficulty breathing, swelling of face/throat): Use epinephrine auto-injector if available and call 911",
      "Seek medical attention for all animal and snake bites and for severe reactions to insect stings"
    ],
    image: "/placeholder.svg"
  },
  asthmaAttack: {
    title: "Asthma Attack",
    steps: [
      "Help the person sit upright and stay calm",
      "Assist them in using their rescue inhaler (usually blue) if available",
      "Encourage slow, steady breathing",
      "Remove triggers if possible (move away from allergens or cold air)",
      "If symptoms don't improve after using the inhaler, or if the person can't speak in full sentences, call emergency services (911)",
      "Stay with the person until help arrives or symptoms improve"
    ],
    image: "/placeholder.svg"
  },
  // ... more first aid guides
  heartAttack: {
    title: "Heart Attack or Chest Pain",
    steps: [
      "Call emergency services (911) immediately",
      "Help the person into a comfortable position, typically sitting with knees bent and head supported",
      "Loosen tight clothing",
      "If the person is not allergic to aspirin and local protocols permit, give them 1 adult aspirin (325 mg) or 4 low-dose (81 mg) aspirin to chew",
      "If the person becomes unconscious, check for breathing and pulse; start CPR if necessary",
      "If an AED (automated external defibrillator) is available, use it following the instructions"
    ],
    image: "/placeholder.svg"
  },
  seizures: {
    title: "Seizures (Fits)",
    steps: [
      "Help the person to the ground and clear the area of anything hazardous",
      "Place something soft under their head if possible",
      "Don't restrain the person or put anything in their mouth",
      "Turn them onto their side (recovery position) if possible to prevent choking",
      "Time the seizure - if it lasts more than 5 minutes, call emergency services (911)",
      "Stay with the person until they are fully conscious",
      "Call emergency services if: this is their first seizure, the seizure lasts more than 5 minutes, they don't regain consciousness, they have another seizure, they're injured, or they're pregnant"
    ],
    image: "/placeholder.svg"
  },
  poisoning: {
    title: "Poisoning (Food, Chemicals, Drugs)",
    steps: [
      "Call poison control center (1-800-222-1222) or emergency services (911)",
      "Try to identify what and how much of the poison was consumed",
      "Don't induce vomiting unless directed by professionals",
      "If the person is unconscious, having seizures, or not breathing, call 911 immediately",
      "For chemical on skin: Remove contaminated clothing and rinse skin with running water for 15-20 minutes",
      "For poison in eye: Flush with lukewarm water for 15-20 minutes",
      "For inhaled poison: Get the person to fresh air immediately"
    ],
    image: "/placeholder.svg"
  },
  heatStroke: {
    title: "Heat Stroke or Hypothermia",
    steps: [
      "For heat stroke: Move to a cool place, remove excess clothing, apply cool water to skin, place ice packs at neck/armpits/groin, give water if alert",
      "For hypothermia: Move to a warm place, replace wet clothing with dry, warm blankets, provide warm beverages if conscious, don't rewarm too quickly",
      "Monitor breathing and consciousness",
      "Call emergency services (911) for severe cases",
      "For heat stroke: Don't give medication to lower temperature",
      "For hypothermia: Don't use direct heat (like heating pads)"
    ],
    image: "/placeholder.svg"
  },
  eyeInjuries: {
    title: "Eye Injuries",
    steps: [
      "Don't rub the eye or touch any object embedded in the eye",
      "For chemical in eye: Rinse with clean water for 15-20 minutes",
      "For foreign object: Blink repeatedly, flush with water, or pull upper lid over lower lid",
      "For blows to the eye: Apply cold compress without pressure",
      "For cuts/punctures: Cover lightly with sterile bandage, don't wash or apply pressure",
      "Seek medical attention immediately for severe injuries or vision changes"
    ],
    image: "/placeholder.svg"
  },
  nosebleeds: {
    title: "Nosebleeds",
    steps: [
      "Sit upright and lean slightly forward",
      "Pinch the soft part of the nose just below the bony ridge firmly for 10-15 minutes",
      "Breathe through your mouth",
      "Apply an ice pack to the bridge of the nose to constrict blood vessels",
      "After bleeding stops, avoid bending, straining, or heavy lifting for a few hours",
      "Seek medical attention if: bleeding continues after 20 minutes, is heavy, follows injury, or if the person is on blood thinners"
    ],
    image: "/placeholder.svg"
  },
  drowning: {
    title: "Drowning",
    steps: [
      "Ensure your own safety before attempting rescue",
      "Remove the person from water if safe to do so",
      "Check for breathing and pulse",
      "If not breathing, begin CPR immediately",
      "Continue CPR until the person responds or help arrives",
      "Keep the person warm with dry blankets or clothing",
      "All drowning victims should receive medical attention, even if they seem recovered"
    ],
    image: "/placeholder.svg"
  },
  allergicReactions: {
    title: "Allergic Reactions (Anaphylaxis)",
    steps: [
      "Call emergency services (911) immediately for severe reactions",
      "Help the person use an epinephrine auto-injector (like an EpiPen) if available",
      "Have them lie still with legs elevated",
      "Loosen tight clothing and cover with a blanket",
      "Don't give them anything to drink",
      "If there's vomiting, turn their head to the side to prevent choking",
      "Be prepared to perform CPR if breathing stops"
    ],
    image: "/placeholder.svg"
  },
  hypoglycemia: {
    title: "Hypoglycemia (Low Blood Sugar)",
    steps: [
      "If the person is conscious, give them 15-20g of fast-acting carbohydrates (juice, regular soda, honey, or glucose tablets)",
      "Wait 15 minutes and check for improvement",
      "If symptoms persist, give another 15g of carbohydrates",
      "Once they're feeling better, provide a more substantial snack or meal",
      "If the person loses consciousness, don't give food or drink; place in recovery position and call emergency services (911)",
      "If trained and if glucose gel/glucagon is available, administer according to instructions"
    ],
    image: "/placeholder.svg"
  },
  hyperventilation: {
    title: "Hyperventilation",
    steps: [
      "Encourage the person to stay calm and reassure them they're not in danger",
      "Help them slow their breathing by breathing with them: slowly in through the nose for a count of 4, hold for 1-2 seconds, out through pursed lips for a count of 6",
      "Encourage them to close their eyes and focus on their breathing",
      "Don't use a paper bag (outdated advice)",
      "If symptoms worsen or don't improve within a few minutes, seek medical attention",
      "If this is a recurrent issue, encourage the person to see a healthcare provider"
    ],
    image: "/placeholder.svg"
  },
  foreignObject: {
    title: "Foreign Object in Eye/Ear/Nose",
    steps: [
      "For eye: Don't rub, try blinking, flush with water, or pull upper lid over lower lid; see doctor if unsuccessful",
      "For ear: Don't insert anything into the ear canal; if an insect, tilt head with affected ear up and pour warm water in; seek medical attention",
      "For nose: Don't try to remove deep objects; have the person breathe through mouth, gently press and close the unaffected nostril, and blow gently; seek medical attention if unsuccessful",
      "Don't use tweezers to attempt removal unless the object is clearly visible and easily grasped"
    ],
    image: "/placeholder.svg"
  },
};

const FirstAidHelper = () => {
  const [selectedGuide, setSelectedGuide] = useState<keyof typeof firstAidGuides | null>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [filteredGuides, setFilteredGuides] = useState<Array<{key: string, title: string}>>([]);

  // Update filtered guides whenever search query changes
  React.useEffect(() => {
    const query = searchQuery.toLowerCase().trim();
    if (!query) {
      // If no search query, show all guides
      setFilteredGuides(
        Object.entries(firstAidGuides).map(([key, guide]) => ({
          key,
          title: guide.title
        }))
      );
    } else {
      // Filter guides based on search query
      const filtered = Object.entries(firstAidGuides).filter(([_, guide]) => 
        guide.title.toLowerCase().includes(query)
      ).map(([key, guide]) => ({
        key,
        title: guide.title
      }));
      setFilteredGuides(filtered);
    }
  }, [searchQuery]);

  return (
    <Card className="shadow-lg">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Bandage className="h-5 w-5 text-red-500" />
          First Aid Helper
        </CardTitle>
        <CardDescription>Step-by-step first aid instructions for common emergencies</CardDescription>
      </CardHeader>
      <CardContent>
        {!selectedGuide ? (
          <div className="space-y-4">
            <div className="relative">
              <Search className="absolute left-3 top-3 text-gray-400" size={16} />
              <Input
                className="pl-10"
                placeholder="Search for a condition or emergency..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            
            <ScrollArea className="h-[500px] pr-4">
              <div className="grid gap-2">
                {filteredGuides.length > 0 ? (
                  filteredGuides.map(({key, title}) => (
                    <Button
                      key={key}
                      variant="outline"
                      className="w-full justify-start text-left"
                      onClick={() => setSelectedGuide(key as keyof typeof firstAidGuides)}
                    >
                      {title}
                    </Button>
                  ))
                ) : (
                  <p className="text-center py-6 text-gray-500">No matching first aid guides found</p>
                )}
              </div>
            </ScrollArea>
          </div>
        ) : (
          <div className="space-y-4">
            <Button 
              variant="ghost" 
              onClick={() => setSelectedGuide(null)}
              className="mb-4"
            >
              ← Back to all guides
            </Button>
            
            <h3 className="text-lg font-semibold">{firstAidGuides[selectedGuide].title}</h3>
            
            <img
              src={firstAidGuides[selectedGuide].image}
              alt={firstAidGuides[selectedGuide].title}
              className="w-full h-48 object-cover rounded-lg mb-4"
            />
            
            <ScrollArea className="h-[300px] rounded-md border p-4">
              <ol className="space-y-4">
                {firstAidGuides[selectedGuide].steps.map((step, index) => (
                  <li key={index} className="flex gap-2">
                    <span className="font-bold">{index + 1}.</span>
                    {step}
                  </li>
                ))}
              </ol>
            </ScrollArea>

            <div className="mt-4 p-4 bg-red-50 rounded-lg">
              <p className="text-red-600 text-sm font-medium">
                Always call emergency services (911) for serious medical emergencies.
                This guide is for informational purposes only.
              </p>
            </div>
          </div>
        )}
      </CardContent>
    </Card>
  );
};

export default FirstAidHelper;
