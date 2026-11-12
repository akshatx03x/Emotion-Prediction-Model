import os
import time
from playwright.sync_api import sync_playwright

def run_verification():
    console_errors = []
    
    with sync_playwright() as p:
        try:
            browser = p.chromium.launch(headless=True)
        except Exception:
            try:
                browser = p.chromium.launch(headless=True, channel="chrome")
            except Exception:
                browser = p.chromium.launch(headless=True, channel="msedge")
                
        page = browser.new_page(viewport={"width": 1400, "height": 950})
        page.on("console", lambda msg: console_errors.append(msg.text) if msg.type == "error" else None)
        
        print("Navigating to http://localhost:3000...")
        page.goto("http://localhost:3000", wait_until="networkidle")
        time.sleep(2)
        
        title = page.title()
        print(f"Page Title: {title}")
        
        heading = page.locator("h1").inner_text()
        print(f"Main Heading: {heading}")
        assert "Understand the emotion behind every sentence" in heading
        
        # Take hero screenshot
        os.makedirs("verification_screenshots", exist_ok=True)
        page.screenshot(path="verification_screenshots/dark_saas_hero.png", full_page=False)
        print("Saved screenshot: verification_screenshots/dark_saas_hero.png")
        
        # Scroll to Analyzer section
        analyzer = page.locator("#analyzer")
        analyzer.scroll_into_view_if_needed()
        time.sleep(0.5)
        
        # Click on Joy preset
        joy_btn = analyzer.locator("button:has-text('joy:')")
        joy_btn.click()
        time.sleep(0.3)
        
        textarea = analyzer.locator("textarea")
        print(f"Textarea content: \"{textarea.input_value()}\"")
        assert len(textarea.input_value()) > 0
        
        # Click Analyze Emotion button
        print("Clicking 'Analyze Emotion'...")
        analyzer.locator("button:has-text('Analyze Emotion')").click()
        
        # Wait for result in analyzer
        page.locator("#analyzer h3:has-text('Joy')").wait_for(timeout=10000)
        print("PASS: Joy prediction card appeared inside analyzer!")
        
        time.sleep(0.5)
        page.screenshot(path="verification_screenshots/dark_prediction_result.png", full_page=False)
        print("Saved screenshot: verification_screenshots/dark_prediction_result.png")
        
        # Full page screenshot
        page.screenshot(path="verification_screenshots/dark_full_page.png", full_page=True)
        print("Saved screenshot: verification_screenshots/dark_full_page.png")
        
        print(f"\nConsole Errors Count: {len(console_errors)}")
        if console_errors:
            print("Errors:", console_errors)
        else:
            print("Zero console errors! Beautiful dark SaaS runtime.")
            
        browser.close()
        print("\nAll verifications passed!")

if __name__ == "__main__":
    run_verification()
